// @ts-nocheck
import type { CtaBannerProps } from '@/components/cta-banner/CtaBanner';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { linkField, textField } from '@/mocks/fields';

export const createCtaBannerProps = (
  overrides: Partial<CtaBannerProps> = {}
): CtaBannerProps => ({
  rendering: createMockRendering('CtaBanner'),
  params: {
    colorScheme: 'primary',
  },
  fields: {
    titleRequired: textField('Launch faster with Sitecore XM Cloud'),
    descriptionOptional: textField(
      'Accelerate composable delivery with production-ready components, Storybook coverage, and Playwright smoke tests.'
    ),
    linkOptional: linkField({ href: '#', text: 'Schedule a walkthrough' }),
  },
  ...overrides,
});

export const createCtaBannerMock = createCtaBannerProps;
