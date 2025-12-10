// @ts-nocheck
import type { StickyContactBarProps } from '@/components/StickyContactBar/StickyContactBar.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, textFieldJson } from '@/mocks/fields';

export const createStickyContactBarProps = (
  overrides: Partial<StickyContactBarProps> = {}
): StickyContactBarProps => ({
  rendering: createMockRendering('StickyContactBar'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        teaserLabel: textFieldJson('Talk to our experts'),
        contactNumber: textFieldJson('+49 211 875 398 420'),
        secondaryCta: linkFieldJson({
          href: '/en/workwear/contact',
          text: 'Contact form',
        }),
        icon: imageFieldJson({
          src: '/icons/phone-white.svg',
          width: 32,
          height: 32,
          alt: 'Phone icon',
        }),
        theme: textFieldJson('red'),
      },
    },
  },
  ...overrides,
});

export const createStickyContactBarMock = createStickyContactBarProps;
