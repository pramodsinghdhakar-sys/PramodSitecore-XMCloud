import { NextRequest, NextResponse } from 'next/server';
import { readFileSync } from 'fs';
import { join } from 'path';
import { componentMap } from '@sitecore/component-map';

/**
 * This API route is used by Sitecore Editor in XM Cloud
 * to provide editing configuration.
 */

// CORS headers for Sitecore Page Editor
// Sitecore Page Editor runs on pages.sitecorecloud.io
const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*', // Allow all origins for flexibility, or specify 'https://pages.sitecorecloud.io' for stricter security
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, sc-mode, sc-apikey, sc-language, x-sitecore-site-name, x-sitecore-locale',
  'Access-Control-Max-Age': '86400',
};

/**
 * GET handler for editing configuration
 */
export async function GET() {
  // Extract component names from componentMap
  const components = Array.from(componentMap.keys());

  // Read metadata.json at runtime
  let metadata: any = {};
  try {
    const metadataPath = join(process.cwd(), '.sitecore', 'metadata.json');
    metadata = JSON.parse(readFileSync(metadataPath, 'utf-8'));
  } catch (error) {
    console.warn('[Editing Config] Could not read metadata.json:', error);
  }

  return NextResponse.json(
    {
      components,
      metadata,
    },
    {
      status: 200,
      headers: CORS_HEADERS,
    },
  );
}

/**
 * Handle CORS preflight requests for XM Cloud Page Editor
 */
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}