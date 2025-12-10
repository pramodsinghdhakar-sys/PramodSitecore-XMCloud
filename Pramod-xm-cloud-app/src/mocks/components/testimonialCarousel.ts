// @ts-nocheck
import { createMockRendering, createMockParams } from '@/mocks/sitecore';
import { textFieldJson } from '@/mocks/fields';

const createTestimonial = (quote: string, attribution: string) => ({
  testimonialQuote: textFieldJson(quote),
  testimonialAttribution: textFieldJson(attribution),
});

export const createTestimonialCarouselProps = () => ({
  rendering: createMockRendering('TestimonialCarousel'),
  params: createMockParams({}),
  fields: {
    data: {
      datasource: {
        children: {
          results: [
            createTestimonial(
              'Sitecore XM Cloud gave us a unified workflow across marketers and engineers, letting us ship weekly instead of quarterly.',
              'Tara Nguyen, Director of Digital Platform'
            ),
            createTestimonial(
              'The accelerator components let us focus on differentiation instead of rebuilding the basics for every campaign.',
              'Jaylen Ortiz, Senior Product Manager'
            ),
            createTestimonial(
              'Content governance is now embedded into our design system, saving countless hours of manual review.',
              'Amelia Locke, Global Content Lead'
            ),
          ],
        },
      },
    },
  },
  name: 'testimonial-carousel',
  sitecoreProvider: {},
  Testimonials: [],
});


export const createTestimonialCarouselMock = createTestimonialCarouselProps;
