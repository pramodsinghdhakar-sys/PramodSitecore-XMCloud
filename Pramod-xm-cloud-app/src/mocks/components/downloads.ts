// @ts-nocheck
import type { DownloadsProps } from '@/components/Downloads/Downloads.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { textFieldJson, linkFieldJson } from '@/mocks/fields';

export const createDownloadsMock = (
  overrides: Partial<DownloadsProps> = {}
): DownloadsProps => ({
  rendering: createMockRendering('Downloads'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('Downloads'),
        downloadItems: {
          results: [
            {
              displayName: textFieldJson('Product Brochure 2024'),
              description: textFieldJson(
                'Complete overview of our workwear collection including sizing charts and fabric specifications'
              ),
              fileLink: linkFieldJson({
                href: '/media/brochures/product-brochure-2024.pdf',
                text: 'Download Product Brochure',
                target: '_blank',
              }),
              fileType: textFieldJson('pdf'),
              fileSizeOverride: textFieldJson('2.4 MB'),
            },
            {
              displayName: textFieldJson('Safety Datasheet'),
              description: textFieldJson(
                'Technical safety information and compliance documentation for our industrial workwear'
              ),
              fileLink: linkFieldJson({
                href: '/media/documents/safety-datasheet.pdf',
                text: 'Download Safety Datasheet',
                target: '_blank',
              }),
              fileType: textFieldJson('pdf'),
              fileSizeOverride: textFieldJson('1.8 MB'),
            },
            {
              displayName: textFieldJson('Certification Overview'),
              description: textFieldJson(
                'ISO certifications and quality assurance documentation'
              ),
              fileLink: linkFieldJson({
                href: '/media/certificates/iso-certification.pdf',
                text: 'Download Certification',
                target: '_blank',
              }),
              fileType: textFieldJson('pdf'),
              fileSizeOverride: textFieldJson('856 KB'),
            },
            {
              displayName: textFieldJson('Size Chart'),
              description: textFieldJson(
                'Detailed sizing guide for all workwear categories'
              ),
              fileLink: linkFieldJson({
                href: '/media/guides/size-chart.xlsx',
                text: 'Download Size Chart',
                target: '_blank',
              }),
              fileType: textFieldJson('xlsx'),
              fileSizeOverride: textFieldJson('324 KB'),
            },
            {
              displayName: textFieldJson('Fabric Specifications'),
              description: textFieldJson(
                'Technical specifications for materials and fabric compositions'
              ),
              fileLink: linkFieldJson({
                href: '/media/technical/fabric-specs.docx',
                text: 'Download Specifications',
                target: '_blank',
              }),
              fileType: textFieldJson('docx'),
              fileSizeOverride: textFieldJson('1.2 MB'),
            },
          ],
        },
      },
    },
  },
  ...overrides,
});
