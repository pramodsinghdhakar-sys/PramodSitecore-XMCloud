// @ts-nocheck
import type { TestimonialProps } from '@story-book/Testimonial/Testimonial.props';
import { imageFieldJson, textFieldJson } from '@/mocks/fields';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';

export const createTestimonialProps = (
  overrides: Partial<TestimonialProps> = {}
): TestimonialProps => ({
  rendering: createMockRendering('Testimonial'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        quote: textFieldJson(
          '"We are happy to place our residents’ laundry in the hands of BrightHorizons and can completely rely on our partner."'
        ),
        authorName: textFieldJson('Dorothea Homann, Home Management, Unterföhring retirement complex'),
        portraitImage: imageFieldJson({
          src: 'https://www.cws.com/sites/default/files/2019-03/hc-dorothea-hohmann.jpg',
          alt: 'Portrait of Dorothea Homann',
          width: 1138,
          height: 600,
        }),
      },
    },
  },
  ...overrides,
});

export const createTestimonialMock = createTestimonialProps;
