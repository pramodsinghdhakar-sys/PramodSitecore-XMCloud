// @ts-nocheck
import type { ImageComponentProps } from '@story-book/imageComponent/ImageComponent.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, textFieldJson } from '@/mocks/fields';

export const createImageComponentClaudeProps = (
  overrides: Partial<ImageComponentProps> = {}
): ImageComponentProps => ({
  rendering: createMockRendering('ImageComponent'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        image: imageFieldJson({
          src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&auto=format&fit=crop&q=80',
          width: 1920,
          height: 1080,
          alt: 'CWS service technician delivering freshly laundered garments',
        }),
        altText: textFieldJson('CWS service technician delivering freshly laundered garments'),
        caption: textFieldJson('Deliveries are scheduled weekly to keep your staff equipped.'),
        link: linkFieldJson({
          href: '/en/healthcare/service',
          text: 'Learn more about our service',
          linktype: 'internal',
        }),
      },
    },
  },
  ...overrides,
});

export const createImageComponentClaudeMock = createImageComponentClaudeProps;
