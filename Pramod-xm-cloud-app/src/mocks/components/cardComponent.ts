// @ts-nocheck
import type { CardComponentProps } from '@/components/CardComponent/CardComponent.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { textFieldJson, richTextFieldJson, linkFieldJson } from '@/mocks/fields';

export const createCardComponentProps = (
  overrides: Partial<CardComponentProps> = {}
): CardComponentProps => ({
  rendering: createMockRendering('CardComponent'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('All-inclusive service'),
        bodyCopy: richTextFieldJson(
          '<p>We collect, wash, repair, and deliver your garments on a schedule tailored to your needs.</p>'
        ),
        ctaText: textFieldJson('Learn more'),
        ctaLink: linkFieldJson({
          href: '/en/workwear/service',
          text: 'Learn more',
        }),
      },
    },
  },
  ...overrides,
});
export const createCardComponentMock = createCardComponentProps;
