import { headers, draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import { isDesignLibraryPreviewData } from '@sitecore-content-sdk/nextjs/editing';
import scConfig from 'sitecore.config';
import sitecoreClient from '@/lib/sitecore-client';
import SitecoreRenderRoot from '@components/sitecore/SitecoreRenderRoot';
import { componentMap } from '../../../.sitecore/component-map';

type CatchAllParams = {
  path?: string[];
};

const DEFAULT_LOCALE = process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE || 'en';
const DEFAULT_SITE = process.env.NEXT_PUBLIC_DEFAULT_SITE_NAME || scConfig.defaultSite;

const resolvePath = (segments?: string[]) => {
  if (!segments || segments.length === 0) {
    return '/';
  }

  return `/${segments.join('/')}`;
};

const resolveLocale = (languageHeader?: string | null) => {
  // Normalize to base language (e.g., 'en-IN' -> 'en')
  const normalize = (val: string) => (val?.split('-')[0]?.split('_')[0] || '').toLowerCase();
  if (!languageHeader) {
    return normalize(DEFAULT_LOCALE) || 'en';
  }
  const first = languageHeader.split(',')[0]?.trim();
  return (first ? normalize(first) : null) || normalize(DEFAULT_LOCALE) || 'en';
};

export default async function SitecoreCatchAllPage({
  params,
  searchParams,
}: {
  params: Promise<CatchAllParams>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const resolvedParams = await params;
  const currentPath = resolvePath(resolvedParams?.path);
  const headerList = await headers();
  const locale: string =
    headerList.get('sc-language') ??
    resolveLocale(headerList.get('x-sitecore-locale')) ??
    resolveLocale(headerList.get('accept-language'));
  const siteName = headerList.get('x-sitecore-site-name') || DEFAULT_SITE;

  const { isEnabled } = await draftMode();
  let page;

  if (isEnabled) {
    const editingParams = await searchParams;
    if (isDesignLibraryPreviewData(editingParams)) {
      page = await sitecoreClient.getDesignLibraryData(editingParams);
    } else {
      page = await sitecoreClient.getPreview(editingParams);
    }
  } else {
    page =
      (await sitecoreClient
        .getPage(currentPath, {
          site: siteName,
          locale: (locale as string) || DEFAULT_LOCALE,
        })
        .catch((error) => {
          console.error(`Failed to load Sitecore route for ${currentPath}`, error);
          return null;
        })) ?? null;
  }

  if (!page?.layout?.sitecore?.route) {
    notFound();
  }

  try {
    const route = (page as any)?.layout?.sitecore?.route;
    const placeholders = Object.keys(route?.placeholders || {});
    const renderings = placeholders.flatMap((ph) => {
      const comps = Array.isArray(route.placeholders[ph]) ? route.placeholders[ph] : [];
      return comps.map((r: any) => ({
        placeholder: ph,
        componentName: r?.componentName,
        datasource: r?.dataSource || r?.datasource || r?.data?.datasource,
      }));
    });
    console.log('[Sitecore Route Debug]', {
      path: currentPath,
      site: siteName,
      locale,
      placeholders,
      renderings,
    });
  } catch (e) {
    console.warn('Route debug logging failed', e);
  }

  const componentProps = await sitecoreClient.getComponentData(page.layout, {}, componentMap);

  return <SitecoreRenderRoot page={page as any} apiConfig={scConfig.api} componentProps={componentProps} />;
}
