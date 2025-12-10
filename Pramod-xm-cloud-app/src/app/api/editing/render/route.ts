import { createEditingRenderRouteHandlers } from '@sitecore-content-sdk/nextjs/route-handler';
import { NextRequest } from 'next/server';

/**
 * API route to handle Sitecore Editor rendering.
 * When using custom server URL, it should match the rendering host from your Sitecore configuration,
 * (see the settings item under /sitecore/content/<your/site/path>/Settings/Site Grouping).
 *
 * The route handler will:
 *  1. Extract data about the route we need to render from the Sitecore Editor GET request
 *  2. Enable Next.js Draft Mode
 *  3. Pass preview data as query string parameters, alongside required headers and cookies to an internal editing request
 *  4. Return the rendered HTML for editing mode
 */

const { GET, OPTIONS } = createEditingRenderRouteHandlers({});

// Export GET and OPTIONS handlers
export { GET, OPTIONS };

// POST handler - Sitecore Page Editor may use POST, so we delegate to GET handler
// and also map form/JSON body values to query params if Sitecore sends them there.
export async function POST(req: NextRequest) {
  const url = new URL(req.url);
  const initialSecret = url.searchParams.get('secret');
  const initialMode = url.searchParams.get('mode');
  console.log('[Editing render POST] incoming', {
    url: url.toString(),
    method: req.method,
    contentType: req.headers.get('content-type'),
    initialSecret,
    initialMode,
  });

  // If the editor sent parameters in the body (common for POST), copy them into the query string.
  try {
    const contentType = req.headers.get('content-type') || '';
    const rawBody = await req.text();
    if (rawBody) {
      let bodyParams: Record<string, string> = {};
      let rawArgsValue: string | undefined;
      if (contentType.includes('application/json')) {
        bodyParams = JSON.parse(rawBody);
      } else if (contentType.includes('application/x-www-form-urlencoded')) {
        bodyParams = Object.fromEntries(new URLSearchParams(rawBody));
      }

      // Common payload for XM Cloud POST includes `jssEditingSecret` and an `args` array with route info.
      let args = Array.isArray((bodyParams as any).args) ? (bodyParams as any).args[0] : undefined;
      if (typeof args === 'string') {
        rawArgsValue = args;
        // Sometimes args[0] is a query string; parse it.
        try {
          // Try JSON first
          args = JSON.parse(args);
        } catch {
          // Try query string format: /?a=1&b=2
          const q = args.startsWith('/?') ? args.slice(2) : args.startsWith('?') ? args.slice(1) : args;
          const qs = new URLSearchParams(q);
          const obj: Record<string, string> = {};
          qs.forEach((v, k) => (obj[k] = v));
          args = obj;
        }
      }

      const setIfMissing = (targetKey: string, value?: string | null) => {
        if (value && !url.searchParams.get(targetKey)) {
          url.searchParams.set(targetKey, value);
        }
      };

      // Secret
      setIfMissing('secret', (bodyParams as any).jssEditingSecret);

      // Route data from args[0] if present
      const keysToCopy = [
        'secret',
        'sc_site',
        'sc_itemid',
        'sc_lang',
        'route',
        'mode',
        'dataSourceId',
        'sc_uid',
        'sc_renderingId',
        'sc_version',
        'sc_layoutKind',
      ];

      for (const key of keysToCopy) {
        const val = bodyParams[key];
        if (val && !url.searchParams.get(key)) {
          url.searchParams.set(key, val);
        }
      }

      if (args && typeof args === 'object') {
        setIfMissing('sc_site', args.sc_site || args.site || args.siteName);
        setIfMissing('sc_lang', args.sc_lang || args.language);
        setIfMissing('sc_itemid', args.sc_itemid || args.itemId || args.itemid);
        setIfMissing('route', args.route || args.url || args.path);
        setIfMissing('mode', args.mode || args.sc_mode || args.sc_headless_mode);
        setIfMissing('dataSourceId', args.dataSourceId || args.datasourceId || args.datasource);
        setIfMissing('sc_uid', args.sc_uid || args.uid);
        setIfMissing('sc_renderingId', args.sc_renderingId || args.renderingId);
        setIfMissing('sc_version', args.sc_version || args.version);
        setIfMissing('sc_layoutKind', args.sc_layoutKind || args.layoutKind);
      }

      // If route still missing, attempt to derive from the raw args string (e.g., "/?sc_site=...")
      if (!url.searchParams.get('route') && rawArgsValue) {
        const pathPart = rawArgsValue.split('?')[0] || '/';
        setIfMissing('route', pathPart || '/');
      }

      // If mode still missing, default to sc_headless_mode or 'edit'
      if (!url.searchParams.get('mode')) {
        const modeCandidate =
          (args as any)?.sc_headless_mode ||
          (args as any)?.sc_mode ||
          bodyParams['mode'] ||
          (bodyParams as any)['sc_mode'] ||
          (bodyParams as any)['sc_headless_mode'];
        setIfMissing('mode', modeCandidate || 'edit');
      }

      console.log('[Editing render POST] body parsed', {
        contentType,
        rawBodyLength: rawBody.length,
        bodyKeys: Object.keys(bodyParams),
        hasArgs: !!args,
        argsType: args ? typeof args : null,
        argsKeys: args && typeof args === 'object' ? Object.keys(args) : [],
        argsSample: args && typeof args === 'object' ? JSON.stringify(args).slice(0, 500) : args,
        derivedRoute: url.searchParams.get('route'),
        derivedMode: url.searchParams.get('mode'),
      });
    }
  } catch (error) {
    console.warn('[Editing render POST] Failed to parse POST body', error);
  }

  // If we mutated the URL, create a new request for the GET handler
  const nextReq = url.toString() === req.url ? req : new NextRequest(url, { headers: req.headers, method: 'GET' });
  console.log('[Editing render POST] forwarding to GET', {
    forwardedUrl: url.toString(),
    finalSecret: url.searchParams.get('secret'),
    finalMode: url.searchParams.get('mode'),
    site: url.searchParams.get('sc_site'),
    itemId: url.searchParams.get('sc_itemid'),
    route: url.searchParams.get('route'),
  });

  const res = await GET(nextReq as NextRequest);
  let bodyText = '';
  const renderingHost =
    process.env.NEXT_PUBLIC_RENDERING_HOST_URL ||
    process.env.SITECORE_INTERNAL_EDITING_HOST_URL ||
    url.origin;

  try {
    const clone = res.clone();
    bodyText = await clone.text();

    // Ensure relative asset URLs resolve to the rendering host in the editor iframe.
    if (renderingHost) {
      const baseTag = `<base href="${renderingHost.replace(/\/$/, '')}/">`;
      if (!/<!--\s*rendering-base\s*-->/.test(bodyText) && !/<base\s+href=/i.test(bodyText)) {
        bodyText = bodyText.replace(/<head([^>]*)>/i, `<head$1>${baseTag}<!-- rendering-base -->`);
      }
      const normalize = (html: string) =>
        html
          // Ensure _next assets are absolute
          .replace(/((href|src)=\")\/_next\//g, `$1${renderingHost.replace(/\/$/, '')}/_next/`)
          // Ensure root-relative API or image links stay on rendering host
          .replace(/((href|src)=\")\//g, `$1${renderingHost.replace(/\/$/, '')}/`);
      bodyText = normalize(bodyText);
    }

    console.log('[Editing render POST] GET response', {
      status: clone.status,
      contentType: clone.headers.get('content-type'),
      bodySample: bodyText.slice(0, 500),
    });
  } catch (err) {
    console.warn('[Editing render POST] Failed to read GET response body', err);
  }

  // XM Cloud CM expects JSON and tries to deserialize; wrap HTML in JSON to avoid "<" parse errors.
  const headers = new Headers(res.headers);
  headers.set('Content-Type', 'application/json');
  return new Response(JSON.stringify({ html: bodyText }), {
    status: res.status,
    headers,
  });
}
