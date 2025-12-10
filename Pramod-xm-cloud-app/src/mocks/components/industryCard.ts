// @ts-nocheck
import type { IndustryCardProps } from '@/components/IndustryCard/industry-card.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, textFieldJson } from '@/mocks/fields';

export const createIndustryCardProps = (
  overrides: Partial<IndustryCardProps> = {}
): IndustryCardProps => ({
  rendering: createMockRendering('IndustryCard'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('Construction industry'),
        destinationLink: linkFieldJson({
          href: '/en/workwear/sectors/construction',
          text: 'Discover it',
        }),
        image: imageFieldJson({
          src: 'https://images.unsplash.com/photo-1523294587484-bae6cc870010?w=800&auto=format&fit=crop&q=80',
          width: 800,
          height: 533,
          alt: 'Construction worker wearing safety gear',
        }),
        ctaText: textFieldJson('Discover it'),
        themeTag: textFieldJson('workwear'),
      },
    },
  },
  ...overrides,
});

export const createIndustryCardMock = createIndustryCardProps;
