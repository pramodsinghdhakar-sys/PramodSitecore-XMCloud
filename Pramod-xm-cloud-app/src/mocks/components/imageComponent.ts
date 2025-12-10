// @ts-nocheck
import type { ImageComponentProps } from '@story-book/imageComponent/ImageComponent.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, textFieldJson } from '@/mocks/fields';

export const createImageComponentMock = (
  overrides: Partial<ImageComponentProps> = {}
): ImageComponentProps => ({
  rendering: createMockRendering('ImageComponent'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        image: imageFieldJson({
          src: 'https://www.cws.com/sites/default/files/styles/cover_large_2000_x_/public/2019-03/hc-house-unterfohring.png.webp?itok=6V6bYz46',
          alt: 'CWS technician delivering freshly laundered garments',
          width: 2000,
          height: 1080,
        }),
        altText: textFieldJson('CWS technician delivering freshly laundered garments'),
      },
    },
  },
  ...overrides,
});
