// @ts-nocheck
import type { WorkwearCollectionsTeaserGridProps } from '@/components/WorkwearCollectionsTeaserGrid/WorkwearCollectionsTeaserGrid.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, richTextFieldJson, textFieldJson } from '@/mocks/fields';

export const createWorkwearCollectionsTeaserGridMock = (
  overrides: Partial<WorkwearCollectionsTeaserGridProps> = {}
): WorkwearCollectionsTeaserGridProps => ({
  rendering: createMockRendering('WorkwearCollectionsTeaserGrid'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        sectionTitle: textFieldJson('Discover our workwear collections'),
        introCopy: richTextFieldJson(
          '<p>Explore curated outfits tailored for specific industries and safety requirements.</p>'
        ),
        collections: {
          targetItems: [
            {
              id: 'construction-1',
              name: 'Construction',
              fields: {
                datasource: {
                  title: textFieldJson('Construction'),
                  cardImage: imageFieldJson({
                    src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&auto=format&fit=crop&q=80',
                    width: 1200,
                    height: 800,
                    alt: 'Construction collection',
                  }),
                  ctaText: textFieldJson('Discover'),
                  ctaLink: linkFieldJson({
                    href: '/en/workwear/collections/construction',
                    text: 'Discover',
                  }),
                  overlayShade: textFieldJson('dark'),
                  analyticsTag: textFieldJson('collection-construction'),
                },
              },
            },
            {
              id: 'healthcare-1',
              name: 'Healthcare',
              fields: {
                datasource: {
                  title: textFieldJson('Healthcare'),
                  cardImage: imageFieldJson({
                    src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&auto=format&fit=crop&q=80',
                    width: 1200,
                    height: 800,
                    alt: 'Healthcare collection',
                  }),
                  ctaText: textFieldJson('Discover'),
                  ctaLink: linkFieldJson({
                    href: '/en/workwear/collections/healthcare',
                    text: 'Discover',
                  }),
                  overlayShade: textFieldJson('medium'),
                  analyticsTag: textFieldJson('collection-healthcare'),
                },
              },
            },
            {
              id: 'food-service-1',
              name: 'Food Service',
              fields: {
                datasource: {
                  title: textFieldJson('Food Service'),
                  cardImage: imageFieldJson({
                    src: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1200&auto=format&fit=crop&q=80',
                    width: 1200,
                    height: 800,
                    alt: 'Food Service collection',
                  }),
                  ctaText: textFieldJson('Discover'),
                  ctaLink: linkFieldJson({
                    href: '/en/workwear/collections/food-service',
                    text: 'Discover',
                  }),
                  overlayShade: textFieldJson('light'),
                  analyticsTag: textFieldJson('collection-food-service'),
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
