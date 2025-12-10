// @ts-nocheck
import { createMockRendering, createMockParams } from '@/mocks/sitecore';
import { imageField, linkField, textField } from '@/mocks/fields';

export const createVideoProps = () => ({
  rendering: createMockRendering('Video'),
  params: createMockParams({ useModal: '0', displayIcon: '1', darkPlayIcon: '0' }),
  fields: {
    video: linkField({
      href: 'https://www.youtube.com/watch?v=kXYiU_JCYtU',
      text: 'Watch the demo',
    }),
    image: imageField({
      src: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80',
      alt: 'Product walkthrough preview',
    }),
    title: textField('Inside the XM Cloud accelerator'),
    caption: textField('Highlights from our latest component library release.'),
  },
  playButtonClassName: 'rounded-full bg-black/70 text-white p-4 flex items-center justify-center',
});

export const createVideoMock = createVideoProps;
