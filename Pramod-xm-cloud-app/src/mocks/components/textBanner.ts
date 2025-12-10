// @ts-nocheck
import { createMockRendering, createMockParams } from '@/mocks/sitecore';
import { imageField, linkField, textField } from '@/mocks/fields';

export const createTextBannerProps = () => ({
  rendering: createMockRendering('TextBanner'),
  params: createMockParams({ theme: 'light' }),
  fields: {
    heading: textField('Accelerate your XM Cloud launch'),
    description: textField(
      'Bundle authoring guidelines, design tokens, and analytics tracking into a single release cadence.'
    ),
    link: linkField({ href: '#', text: 'Explore blueprints' }),
    image: imageField({
      src: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=1600&q=80',
      alt: 'Screenshots of dashboards',
    }),
  },
});


export const createTextBannerMock = createTextBannerProps;
