// @ts-nocheck
import type { IndustryTeaserGridProps } from '@components_codex/IndustryTeaserGrid/industry-teaser-grid.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, richTextFieldJson, textFieldJson } from '@/mocks/fields';

export const createIndustryTeaserGridMock = (
  overrides: Partial<IndustryTeaserGridProps> = {}
): IndustryTeaserGridProps => ({
  rendering: createMockRendering('IndustryTeaserGrid'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('Workwear for your industry'),
        introCopy: richTextFieldJson(
          '<p>Select your sector to discover tailored workwear solutions.</p>'
        ),
        industryTeasers: {
          targetItems: [
            {
              id: 'construction-1',
              name: 'Construction',
              fields: {
                datasource: {
                  title: textFieldJson('Construction'),
                  destinationLink: linkFieldJson({
                    href: '/en/workwear/sectors/construction',
                    text: 'Discover it',
                    linktype: 'internal',
                    target: '_self',
                  }),
                  image: imageFieldJson({
                    src: 'https://images.unsplash.com/photo-1523294587484-bae6cc870010?w=840&auto=format&fit=crop&q=80',
                    width: 840,
                    height: 680,
                    alt: 'Construction specialists wearing high-visibility workwear on site',
                  }),
                  ctaText: textFieldJson('Discover it'),
                  themeTag: textFieldJson('workwear'),
                },
              },
            },
            {
              id: 'healthcare-1',
              name: 'Healthcare',
              fields: {
                datasource: {
                  title: textFieldJson('Healthcare'),
                  destinationLink: linkFieldJson({
                    href: '/en/workwear/sectors/healthcare',
                    text: 'Discover it',
                    linktype: 'internal',
                    target: '_self',
                  }),
                  image: imageFieldJson({
                    src: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=820&auto=format&fit=crop&q=80',
                    width: 820,
                    height: 640,
                    alt: 'Healthcare team walking through hospital corridor',
                  }),
                  ctaText: textFieldJson('Discover it'),
                  themeTag: textFieldJson('healthcare'),
                },
              },
            },
            {
              id: 'hospitality-1',
              name: 'Hospitality',
              fields: {
                datasource: {
                  title: textFieldJson('Hospitality'),
                  destinationLink: linkFieldJson({
                    href: '/en/workwear/sectors/hospitality',
                    text: 'Discover it',
                    linktype: 'internal',
                    target: '_self',
                  }),
                  image: imageFieldJson({
                    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=820&auto=format&fit=crop&q=80',
                    width: 820,
                    height: 640,
                    alt: 'Hospitality team serving guests at a restaurant',
                  }),
                  ctaText: textFieldJson('Discover it'),
                  themeTag: textFieldJson('hygiene'),
                },
              },
            },
            {
              id: 'logistics-1',
              name: 'Logistics',
              fields: {
                datasource: {
                  title: textFieldJson('Logistics & Transport'),
                  destinationLink: linkFieldJson({
                    href: '/en/workwear/sectors/logistics',
                    text: 'Discover it',
                    linktype: 'internal',
                    target: '_self',
                  }),
                  image: imageFieldJson({
                    src: 'https://images.unsplash.com/photo-1545074471-0674e5657221?w=840&auto=format&fit=crop&q=80',
                    width: 840,
                    height: 640,
                    alt: 'Logistics staff coordinating warehouse operations',
                  }),
                  ctaText: textFieldJson('Discover it'),
                  themeTag: textFieldJson('workwear'),
                },
              },
            },
            {
              id: 'cleanrooms-1',
              name: 'Cleanrooms',
              fields: {
                datasource: {
                  title: textFieldJson('Cleanrooms'),
                  destinationLink: linkFieldJson({
                    href: '/en/workwear/sectors/cleanrooms',
                    text: 'Discover it',
                    linktype: 'internal',
                    target: '_self',
                  }),
                  image: imageFieldJson({
                    src: 'https://images.unsplash.com/photo-1579154341052-aa48c31f0d4b?w=840&auto=format&fit=crop&q=80',
                    width: 840,
                    height: 640,
                    alt: 'Cleanroom specialists inspecting sterile equipment',
                  }),
                  ctaText: textFieldJson('Discover it'),
                  themeTag: textFieldJson('cleanrooms'),
                },
              },
            },
            {
              id: 'facility-management-1',
              name: 'Facility Management',
              fields: {
                datasource: {
                  title: textFieldJson('Facility Management'),
                  destinationLink: linkFieldJson({
                    href: '/en/workwear/sectors/facility-management',
                    text: 'Discover it',
                    linktype: 'internal',
                    target: '_self',
                  }),
                  image: imageFieldJson({
                    src: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=820&auto=format&fit=crop&q=80',
                    width: 820,
                    height: 640,
                    alt: 'Facility management technician maintaining modern office space',
                  }),
                  ctaText: textFieldJson('Discover it'),
                  themeTag: textFieldJson('hygiene'),
                },
              },
            },
          ],
        },
      },
    },
  },
  ...overrides,
});
