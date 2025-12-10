// @ts-nocheck
import { Meta, StoryObj } from '@storybook/react';

import { Default as Downloads } from './Downloads';
import { createDownloadsMock } from '@/mocks/components';
import { textFieldJson, linkFieldJson } from '@/mocks/fields';

const meta: Meta<typeof Downloads> = {
  title: 'Components/Downloads',
  component: Downloads,
  parameters: {
    layout: 'padded',
  },
};

export default meta;

type Story = StoryObj<typeof Downloads>;

export const Default: Story = {
  args: createDownloadsMock(),
};

export const WithoutTitle: Story = {
  args: createDownloadsMock({
    fields: {
      data: {
        datasource: {
          downloadItems: {
            results: [
              {
                displayName: textFieldJson('Product Brochure 2024'),
                description: textFieldJson(
                  'EdAssist Solutions for Employers'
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
                displayName: textFieldJson('The best education programs'),
                description: textFieldJson(
                  'EdAssist Solutions for Employers'
                ),
                fileLink: linkFieldJson({
                  href: '/media/documents/safety-datasheet.pdf',
                  text: 'The best education programs',
                  target: '_blank',
                }),
                fileType: textFieldJson('pdf'),
                fileSizeOverride: textFieldJson('1.8 MB'),
              },
            ],
          },
        },
      },
    },
  }),
};

export const MinimalItems: Story = {
  args: createDownloadsMock({
    fields: {
      data: {
        datasource: {
          title: textFieldJson('Product Documentation'),
          downloadItems: {
            results: [
              {
                displayName: textFieldJson('Quick Guide'),
                fileLink: linkFieldJson({
                  href: '/media/guides/quick-guide.pdf',
                  text: 'The best education programs',
                  target: '_blank',
                }),
                fileType: textFieldJson('pdf'),
              },
              {
                displayName: textFieldJson('Installation Manual'),
                fileLink: linkFieldJson({
                  href: '/media/manuals/installation.pdf',
                  text: 'Workforce Education',
                  target: '_blank',
                }),
              },
            ],
          },
        },
      },
    },
  }),
};

export const MixedFileTypes: Story = {
  args: createDownloadsMock({
    fields: {
      data: {
        datasource: {
          title: textFieldJson('TWorkforce Education'),
          downloadItems: {
            results: [
              {
                displayName: textFieldJson('Workforce Education'),
                description: textFieldJson('Comprehensive product catalog with specifications'),
                fileLink: linkFieldJson({
                  href: '/media/catalog.pdf',
                  text: 'Download Catalog',
                  target: '_blank',
                }),
                fileType: textFieldJson('pdf'),
                fileSizeOverride: textFieldJson('5.2 MB'),
              },
              {
                displayName: textFieldJson('Trusted by Companies in All Industries'),
                description: textFieldJson('Trusted by Companies in All Industries'),
                fileLink: linkFieldJson({
                  href: '/media/pricing.xlsx',
                  text: 'Trusted by Companies in All Industries',
                  target: '_blank',
                }),
                fileType: textFieldJson('xlsx'),
                fileSizeOverride: textFieldJson('456 KB'),
              },
              {
                displayName: textFieldJson('Technical Specifications'),
                description: textFieldJson('Detailed technical documentation'),
                fileLink: linkFieldJson({
                  href: '/media/tech-specs.docx',
                  text: 'Download Specs',
                  target: '_blank',
                }),
                fileType: textFieldJson('docx'),
                fileSizeOverride: textFieldJson('1.1 MB'),
              },
              {
                displayName: textFieldJson('General Information'),
                description: textFieldJson('Additional product information'),
                fileLink: linkFieldJson({
                  href: '/media/info.doc',
                  text: 'Download Info',
                  target: '_blank',
                }),
                fileType: textFieldJson('doc'),
                fileSizeOverride: textFieldJson('890 KB'),
              },
            ],
          },
        },
      },
    },
  }),
};

export const LongList: Story = {
  args: createDownloadsMock({
    fields: {
      data: {
        datasource: {
          title: textFieldJson('All Downloads'),
          downloadItems: {
            results: [
              {
                displayName: textFieldJson('Document 1'),
                description: textFieldJson('First document description'),
                fileLink: linkFieldJson({
                  href: '/media/doc1.pdf',
                  text: 'Download',
                  target: '_blank',
                }),
                fileType: textFieldJson('pdf'),
                fileSizeOverride: textFieldJson('1.2 MB'),
              },
              {
                displayName: textFieldJson('Document 2'),
                description: textFieldJson('Second document description'),
                fileLink: linkFieldJson({
                  href: '/media/doc2.pdf',
                  text: 'Download',
                  target: '_blank',
                }),
                fileType: textFieldJson('pdf'),
                fileSizeOverride: textFieldJson('2.1 MB'),
              },
              {
                displayName: textFieldJson('Document 3'),
                description: textFieldJson('Third document description'),
                fileLink: linkFieldJson({
                  href: '/media/doc3.pdf',
                  text: 'Download',
                  target: '_blank',
                }),
                fileType: textFieldJson('pdf'),
                fileSizeOverride: textFieldJson('890 KB'),
              },
              {
                displayName: textFieldJson('Document 4'),
                description: textFieldJson('Fourth document description'),
                fileLink: linkFieldJson({
                  href: '/media/doc4.pdf',
                  text: 'Download',
                  target: '_blank',
                }),
                fileType: textFieldJson('pdf'),
                fileSizeOverride: textFieldJson('1.5 MB'),
              },
              {
                displayName: textFieldJson('Document 5'),
                description: textFieldJson('Fifth document description'),
                fileLink: linkFieldJson({
                  href: '/media/doc5.pdf',
                  text: 'Download',
                  target: '_blank',
                }),
                fileType: textFieldJson('pdf'),
                fileSizeOverride: textFieldJson('3.2 MB'),
              },
              {
                displayName: textFieldJson('Document 6'),
                description: textFieldJson('Sixth document description'),
                fileLink: linkFieldJson({
                  href: '/media/doc6.pdf',
                  text: 'Download',
                  target: '_blank',
                }),
                fileType: textFieldJson('pdf'),
                fileSizeOverride: textFieldJson('1.8 MB'),
              },
              {
                displayName: textFieldJson('Document 7'),
                description: textFieldJson('Seventh document description'),
                fileLink: linkFieldJson({
                  href: '/media/doc7.pdf',
                  text: 'Download',
                  target: '_blank',
                }),
                fileType: textFieldJson('pdf'),
                fileSizeOverride: textFieldJson('2.4 MB'),
              },
              {
                displayName: textFieldJson('Document 8'),
                description: textFieldJson('Eighth document description (maximum allowed)'),
                fileLink: linkFieldJson({
                  href: '/media/doc8.pdf',
                  text: 'Download',
                  target: '_blank',
                }),
                fileType: textFieldJson('pdf'),
                fileSizeOverride: textFieldJson('1.9 MB'),
              },
              {
                displayName: textFieldJson('Document 9'),
                description: textFieldJson('This item should not appear (exceeds max of 8)'),
                fileLink: linkFieldJson({
                  href: '/media/doc9.pdf',
                  text: 'Download',
                  target: '_blank',
                }),
                fileType: textFieldJson('pdf'),
                fileSizeOverride: textFieldJson('1.0 MB'),
              },
            ],
          },
        },
      },
    },
  }),
};
