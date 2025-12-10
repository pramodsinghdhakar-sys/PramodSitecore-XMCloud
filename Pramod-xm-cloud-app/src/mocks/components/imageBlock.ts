// @ts-nocheck
import { createMockRendering, createMockParams } from '@/mocks/sitecore';
import { imageField, textField } from '@/mocks/fields';

export const createImageBlockProps = () => ({
  rendering: createMockRendering('ImageBlock'),
  params: createMockParams({}),
  fields: {
    image: imageField({
      src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80',
      alt: 'Team collaborating in studio',
    }),
    caption: textField('Accelerator launch team at work'),
  },
});


export const createImageBlockMock = createImageBlockProps;
