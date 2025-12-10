// @ts-nocheck
import type { EntityReferenceProps } from '../../components/EntityReference/EntityReference.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, richTextFieldJson, textFieldJson } from '@/mocks/fields';

export const createEntityReferenceProps = (
  overrides: Partial<EntityReferenceProps> = {}
): EntityReferenceProps => ({
  rendering: createMockRendering('EntityReference'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        sectionTitle: textFieldJson('BrightHorizons business clothing & uniforms'),
        sectionSubtitle: textFieldJson('Professional workwear for the perfect appearance'),
        sectionDescription: richTextFieldJson(
          '<p>At BrightHorizons, we offer a comprehensive range of professional workwear solutions to meet the unique needs of businesses in various industries. Whether you are looking for high-visibility safety clothing, durable protective garments, or stylish uniforms, we have you covered. Our products are designed to enhance safety, comfort, and professionalism, ensuring your team looks and feels their best on the job.</p>'
        ),
        references: {
          results: [
            {
              title: textFieldJson('Uniform kit or individual design'),
              description: richTextFieldJson(
                '<p>We provide you with corporate identity clothing concepts for purchase from a single source: from design, purchasing and production to stocking and delivery as well as online stores. You decide whether you want a completely new CI collection or choose from our bestseller collections in uniform, business and workwear styles. We will then customize these according to your wishes. Our standard range includes jackets, blazers, blouses, shirts, skirts and pants, knitwear, blousons and parkas, softshell and fleece jackets, cargo pants and jeans in a wide range of sizes with matching accessories for your own design. With individual branding, your clothing becomes an independent advertising medium. Our designers will advise you personally on embroidery and various printing techniques for your logo. We can create your own corporate fashion collection within a short space of time.</p>'
              ),
              icon: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/styles/photoswipe/public/2024-12/2180024200011-01a_cws_cf_classic_lr.jpg.webp?itok=r1NCJvpt',
                width: 654,
                height: 406,
                alt: 'Laundry service icon',
              }),
              imageAllign: textFieldJson('left'),
            },
            {
              title: textFieldJson('CI clothing for aviation, security, transportation and authorities'),
              description: richTextFieldJson(
                '<p>We also offer sustainable and efficient corporate fashion concepts for your industry. Find out more about our corporate fashion solutions for companies in the aviation industry, the security sector, transport companies and public authorities and get to the heart of your brand in a fashionable way.</p><p>From design, purchasing, production, stocking and distribution, we take care of every step on the way to your new customized workwear.</p>'
              ),
              icon: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/styles/photoswipe/public/2024-12/2551000000047-01_cws_cf_outdoor_lr_0.jpg.webp?itok=dbQpKV6W',
                width: 654,
                height: 372,
                alt: 'Smart lockers icon',
              }),
              imageAllign: textFieldJson('right'),
            },
          ],
        },
      },
    },
  },
  ...overrides,
});
export const createEntityReferenceMock = createEntityReferenceProps;
