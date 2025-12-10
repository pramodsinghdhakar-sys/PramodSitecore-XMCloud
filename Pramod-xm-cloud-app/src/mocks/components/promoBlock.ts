// @ts-nocheck
import { createMockRendering, createMockParams } from '@/mocks/sitecore';
import { imageField, linkField, textField } from '@/mocks/fields';

export const createPromoBlockProps = () => ({
  rendering: createMockRendering('PromoBlock'),
  params: createMockParams({ orientation: 'image-left', variation: 'default' }),
  fields: {
    heading: textField('Launch orchestrated campaigns faster'),
    description: textField(
      'Pair reusable content components with lifecycle automation to streamline go-to-market.'
    ),
    image: imageField({
      src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1400&q=80',
      alt: 'Campaign team reviewing analytics dashboard',
    }),
    link: linkField({ href: '#', text: 'Read success story' }),
  },
});


export const createPromoBlockMock = createPromoBlockProps;
