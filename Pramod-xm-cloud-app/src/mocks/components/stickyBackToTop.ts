// @ts-nocheck
import type { StickyBackToTopProps } from '@/components/StickyBackToTop/StickyBackToTop.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, textFieldJson } from '@/mocks/fields';

export const createStickyBackToTopProps = (
  overrides: Partial<StickyBackToTopProps> = {},
): StickyBackToTopProps => ({
  rendering: createMockRendering('StickyBackToTop'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        directionIcon: imageFieldJson({
          src: '/icons/chevron-up-white.svg',
          width: 24,
          height: 24,
          alt: 'Scroll to top',
        }),
        theme: textFieldJson('dark'),
      },
    },
  },
  ...overrides,
});

export const createStickyBackToTopMock = createStickyBackToTopProps;
