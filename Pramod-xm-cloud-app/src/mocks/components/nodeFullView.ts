// @ts-nocheck
import type { NodeFullViewProps } from '@/components/NodeFullView/NodeFullView.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, richTextFieldJson, textFieldJson } from '@/mocks/fields';

export const createNodeFullViewProps = (
  overrides: Partial<NodeFullViewProps> = {}
): NodeFullViewProps => ({
  rendering: createMockRendering('NodeFullView'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        pageTitle: textFieldJson("CWS Workwear's best-selling product lines"),
        horizontalCards: {
          jsonValue: [
            {
              imageLayout: textFieldJson('half-width'),
              image: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/styles/photoswipe/public/2025-10/1010252-01b_cws_ww_industry_pure_adapted.jpg.webp?itok=DhZ-_Zzr',
                width: 654,
                height: 373,
                alt: 'Hi-Vis workwear collection',
              }),
              title: textFieldJson("Craft clothing Industry Pure"),
              description: richTextFieldJson(
                '<p>CWS Workwear has been a partner to the trades for decades. It comes as no surprise that our trade collections, especially Industry Pure, have been on our bestseller list for many years. Craftsmen love the classic two-tone design, the wide range of colours, and, above all, the extremely high cotton content. Of course, we are happy to add emblems, patches or embroideries to the Industry Pure.</p>'
              ),
              ctaText: textFieldJson('Industry Pure'),
              ctaLink: linkFieldJson({
                href: 'https://www.cws.com/en/workwear/products/craft-clothing',
                text: 'Industry Pure',
              }),
            },
            {
              imageLayout: textFieldJson('third-width'),
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&auto=format&fit=crop&q=80',
                width: 1200,
                height: 800,
                alt: 'Rental service team',
              }),
              title: textFieldJson('Rental Service'),
              description: richTextFieldJson(
                '<p>Take the hassle out of workwear management with our comprehensive rental service. We handle everything from selection and fitting to regular cleaning and maintenance, ensuring your team always looks professional.</p>'
              ),
              ctaText: textFieldJson('Learn About Rental'),
              ctaLink: linkFieldJson({
                href: '/en/workwear/services/rental',
                text: 'Learn About Rental',
              }),
              secondaryCtaText: textFieldJson('Get a Quote'),
              secondaryCtaLink: linkFieldJson({
                href: '/en/contact/quote',
                text: 'Get a Quote',
              }),
            },
            {
              imageLayout: textFieldJson('half-width'),
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=1200&auto=format&fit=crop&q=80',
                width: 1200,
                height: 800,
                alt: 'Protective safety gear',
              }),
              title: textFieldJson('Protective Gear'),
              description: richTextFieldJson(
                '<p>Comprehensive protection for hazardous environments. Our range includes everything from chemical-resistant suits to flame-retardant coveralls, all certified to international safety standards.</p><p>Each piece of protective gear is rigorously tested to ensure it provides the highest level of protection for your specific industry needs.</p>'
              ),
              ctaText: textFieldJson('Browse Protection'),
              ctaLink: linkFieldJson({
                href: '/en/workwear/products/protective',
                text: 'Browse Protection',
              }),
            },
          ],
        },
      },
    },
  },
  ...overrides,
});

export const createNodeFullViewMock = createNodeFullViewProps;
