// @ts-nocheck
import type { SimpleHeadingProps } from '@/components/SimpleHeading/SimpleHeading.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { textFieldJson } from '@/mocks/fields';

export const createSimpleHeadingProps = (
  overrides: Partial<SimpleHeadingProps> = {}
): SimpleHeadingProps => ({
  rendering: createMockRendering('SimpleHeading'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        headingText: textFieldJson('Explore daycare in Massachusetts'),
        headingLevel: textFieldJson('H4'),
      },
    },
  },
  ...overrides,
});

export const createSimpleHeadingMock = createSimpleHeadingProps;
