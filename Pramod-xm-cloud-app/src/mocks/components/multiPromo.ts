// @ts-nocheck
import { createMockRendering, createMockParams } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, textFieldJson } from '@/mocks/fields';

const createPromo = (title: string, image: string, linkText: string) => ({
  heading: textFieldJson(title),
  image: imageFieldJson({ src: image, alt: title }),
  link: linkFieldJson({ href: '#', text: linkText }),
});

export const createMultiPromoProps = () => ({
  rendering: createMockRendering('MultiPromo'),
  params: createMockParams({ numColumns: '3' }),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('Composable success stories'),
        description: textFieldJson(
          'Explore how global teams use Sitecore XM Cloud to orchestrate multi-brand content operations.'
        ),
        children: {
          results: [
            createPromo(
              'Lighthouse Global',
              'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?w=800&q=80',
              'View case study'
            ),
            createPromo(
              'Northern Peaks',
              'https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=800&q=80',
              'Read audit summary'
            ),
            createPromo(
              'Triton Manufacturing',
              'https://images.unsplash.com/photo-1517511620798-cec17d428bc0?w=800&q=80',
              'Watch webinar'
            ),
          ],
        },
      },
    },
  },
  name: 'multi-promo',
  promos: [],
});

export const createMultiPromoMock = createMultiPromoProps;
