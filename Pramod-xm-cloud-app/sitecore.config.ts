import { defineConfig } from '@sitecore-content-sdk/nextjs/config';

const normalizeEdgeUrl = (url?: string | null) => {
  if (!url) return undefined;

  const trimmed = url.trim();
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    return new URL(withProtocol).origin;
  } catch {
    return withProtocol;
  }
};

const EDGE_URL_DEFAULT = 'https://edge-platform.sitecorecloud.io';

const edgeUrl =
  normalizeEdgeUrl(process.env.NEXT_PUBLIC_SITECORE_EDGE_URL) ||
  normalizeEdgeUrl(process.env.SITECORE_EDGE_URL) ||
  EDGE_URL_DEFAULT;

export default defineConfig({
  defaultSite: process.env.NEXT_PUBLIC_DEFAULT_SITE_NAME || 'workwear',
  defaultLanguage: process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE || 'en',
  api: {
    edge: {
      contextId: process.env.NEXT_PUBLIC_SITECORE_EDGE_CONTEXT_ID as string,
      edgeUrl,
    },
  },
  editingSecret: process.env.SITECORE_EDITING_SECRET,
});
