import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import sitecoreClient from '@/lib/sitecore-client';
import scConfig from 'sitecore.config';

const DEFAULT_LOCALE = process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE || 'en';
const DEFAULT_SITE = process.env.NEXT_PUBLIC_DEFAULT_SITE_NAME || 'cws';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Max-Age': '86400',
};

/**
 * API endpoint to fetch Sitecore datasource items by ID.
 * Used by components that need to fetch datasource content when it's not included in the initial page data.
 */
export async function GET(request: NextRequest) {
  console.log('[Sitecore Datasource] GET request received');
  
  // Declare variables outside try block so they're accessible in catch block
  let itemId: string | null = null;
  let site: string = DEFAULT_SITE;
  let lang: string = DEFAULT_LOCALE;
  
  try {
    const searchParams = request.nextUrl.searchParams;
    console.log('[Sitecore Datasource] Search params:', Object.fromEntries(searchParams.entries()));
    
    itemId = searchParams.get('id');
    site = searchParams.get('site') || DEFAULT_SITE;
    lang = searchParams.get('lang') || DEFAULT_LOCALE;

    // Decode URL-encoded ID (in case it's a path like /sitecore/content/...)
    if (itemId) {
      try {
        itemId = decodeURIComponent(itemId);
      } catch {
        // If decoding fails, use original value
      }
    }

    console.log('[Sitecore Datasource] Parsed params:', { itemId, site, lang });

    if (!itemId) {
      console.warn('[Sitecore Datasource] Missing itemId parameter');
      return NextResponse.json(
        { error: 'Missing required parameter: id' },
        {
          status: 400,
          headers: {
            'Content-Type': 'application/json',
            ...CORS_HEADERS,
          },
        },
      );
    }

    // Get headers for Sitecore API authentication
    console.log('[Sitecore Datasource] Fetching headers...');
    let scApiKey: string | null = null;
    try {
      const headerList = await headers();
      scApiKey = headerList.get('sc-apikey') || process.env.NEXT_PUBLIC_SITECORE_API_KEY || null;
      console.log('[Sitecore Datasource] Headers fetched successfully');
    } catch (headerError) {
      console.error('[Sitecore Datasource] Error fetching headers:', headerError);
      // Fall back to environment variable only
      scApiKey = process.env.NEXT_PUBLIC_SITECORE_API_KEY || null;
    }

    console.log('[Sitecore Datasource] Fetching item:', {
      id: itemId,
      site,
      lang,
      hasApiKey: !!scApiKey,
    });

    // Try to fetch the item using GraphQL via Experience Edge
    // The itemId could be a GUID or a path
    const edgeUrl = scConfig.api?.edge?.edgeUrl || process.env.SITECORE_EDGE_URL;
    const contextId = scConfig.api?.edge?.contextId || process.env.SITECORE_CONTEXT_ID;
    const apiKey = scApiKey || process.env.NEXT_PUBLIC_SITECORE_API_KEY;

    if (!edgeUrl || !apiKey) {
      return NextResponse.json(
        {
          error: 'Sitecore Edge configuration missing. Check SITECORE_EDGE_URL and NEXT_PUBLIC_SITECORE_API_KEY environment variables.',
        },
        {
          status: 500,
          headers: {
            'Content-Type': 'application/json',
            ...CORS_HEADERS,
          },
        },
      );
    }

    // Normalize the item path for Experience Edge
    // Experience Edge expects paths relative to the site root or GUIDs
    let normalizedPath = itemId.trim();
    
    // Check if it's a full Sitecore content path
    if (normalizedPath.startsWith('/sitecore/content/')) {
      // Extract the relative path after the site name
      // Example: /sitecore/content/cws/workwear/Home/Data/TextHighlight -> /workwear/Home/Data/TextHighlight
      const parts = normalizedPath.split('/').filter(p => p); // Remove empty strings
      
      // Find the site name in the path (it should be after 'content')
      const contentIndex = parts.indexOf('content');
      if (contentIndex >= 0 && contentIndex < parts.length - 1) {
        const siteInPath = parts[contentIndex + 1];
        // If site matches, extract everything after the site
        if (siteInPath === site && contentIndex + 2 < parts.length) {
          normalizedPath = '/' + parts.slice(contentIndex + 2).join('/');
        } else {
          // Site doesn't match, try to extract path anyway
          if (contentIndex + 2 < parts.length) {
            normalizedPath = '/' + parts.slice(contentIndex + 2).join('/');
          }
        }
      }
    }
    
    // Ensure path starts with / if it's a path (not a GUID)
    if (normalizedPath && !normalizedPath.startsWith('/') && !normalizedPath.match(/^[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}$/i)) {
      normalizedPath = '/' + normalizedPath;
    }

    console.log('[Sitecore Datasource] Normalized path:', { original: itemId, normalized: normalizedPath, site });

    // Construct GraphQL query to fetch item by ID or path
    // Experience Edge accepts both GUIDs and paths as the "path" parameter
    const query = `
      query GetItem($path: String!, $language: String!, $site: String!) {
        item(path: $path, language: $language, site: $site) {
          id
          name
          path
          fields {
            name
            value
            jsonValue
          }
        }
      }
    `;

    const variables = {
      path: normalizedPath, // Use normalized path for Experience Edge
      language: lang,
      site: site,
    };

    try {
      const response = await fetch(edgeUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'sc_apikey': apiKey,
          ...(contextId && { 'sc_contextid': contextId }),
        },
        body: JSON.stringify({ query, variables }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('[Sitecore Datasource] GraphQL error:', response.status, errorText);
        return NextResponse.json(
          {
            error: `Failed to fetch item from Sitecore: ${response.status} ${response.statusText}`,
          },
          {
            status: response.status,
            headers: {
              'Content-Type': 'application/json',
              ...CORS_HEADERS,
            },
          },
        );
      }

      const result = await response.json();

      if (result.errors) {
        console.error('[Sitecore Datasource] GraphQL errors:', result.errors);
        return NextResponse.json(
          {
            error: 'GraphQL query failed',
            details: result.errors,
          },
          {
            status: 400,
            headers: {
              'Content-Type': 'application/json',
              ...CORS_HEADERS,
            },
          },
        );
      }

      const item = result.data?.item;

      if (!item) {
        return NextResponse.json(
          {
            error: 'Item not found',
            id: itemId,
          },
          {
            status: 404,
            headers: {
              'Content-Type': 'application/json',
              ...CORS_HEADERS,
            },
          },
        );
      }

      // Transform the GraphQL response to match expected format
      const fields: Record<string, any> = {};
      if (item.fields && Array.isArray(item.fields)) {
        for (const field of item.fields) {
          if (field.name) {
            // Try jsonValue first, then value, then parse if needed
            let fieldValue = field.jsonValue;
            if (!fieldValue && field.value) {
              fieldValue = field.value;
            }
            if (typeof fieldValue === 'string') {
              try {
                fieldValue = JSON.parse(fieldValue);
              } catch {
                // If parsing fails, use the string value as-is
              }
            }
            if (fieldValue !== undefined && fieldValue !== null) {
              fields[field.name] = fieldValue;
            }
          }
        }
      }

      return NextResponse.json(
        {
          fields,
          id: item.id,
          name: item.name,
        },
        {
          status: 200,
          headers: {
            'Content-Type': 'application/json',
            ...CORS_HEADERS,
          },
        },
      );
    } catch (fetchError) {
      console.error('[Sitecore Datasource] Fetch error:', fetchError);
      return NextResponse.json(
        {
          error: `Failed to fetch datasource: ${fetchError instanceof Error ? fetchError.message : 'Unknown error'}`,
        },
        {
          status: 500,
          headers: {
            'Content-Type': 'application/json',
            ...CORS_HEADERS,
          },
        },
      );
    }
  } catch (error) {
    console.error('[Sitecore Datasource] Error:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    const errorStack = error instanceof Error ? error.stack : undefined;
    
    console.error('[Sitecore Datasource] Full error details:', {
      message: errorMessage,
      stack: errorStack,
      itemId,
      site,
      lang,
    });
    
    return NextResponse.json(
      {
        error: `Failed to fetch datasource: ${errorMessage}`,
        details: errorStack ? errorStack.split('\n').slice(0, 5).join('\n') : undefined,
      },
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          ...CORS_HEADERS,
        },
      },
    );
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

