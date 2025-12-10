// @ts-nocheck
import type { CertificatesSliderProps } from '@/components/CertificatesSlider/certificates-slider.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, richTextFieldJson, textFieldJson } from '@/mocks/fields';

export const createCertificatesSliderMock = (
  overrides: Partial<CertificatesSliderProps> = {}
): CertificatesSliderProps => ({
  rendering: createMockRendering('CertificatesSlider'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('Testimonials and certificates'),
        certificates: {
          results: [
            {
              id: 'c1',
              name: 'Cotton made in Africa',
              title: textFieldJson('Cotton made in Africa'),
              description: richTextFieldJson(
                ' Cotton made in Africa (CmiA) is an internationally recognised standard for sustainable cotton from Africa.'
              ),
              logo: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/styles/medium/public/2024-11/anlage_1_logocmia.png.webp?itok=Oo3QZmAz',
                width: 163,
                height: 220,
                alt: 'LogoCmiA',
              }),
            },
            {
              id: 'c2',
              name: 'OEKO-TEX',
              title: textFieldJson('OEKO-TEX®'),
              description: richTextFieldJson(
                ' Our workwear has been awarded with the OEKO-TEX® STANDARD 100 label. All components of the clothing are ecologically safe.'
              ),
              logo: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/styles/medium/public/2021-05/OTS100_label_12.0.13529_de.png.webp?itok=VfMiRsVU',
                width: 220,
                height: 114,
                alt: 'Oeko Tex Label',
              }),
            },
            {
              id: 'c3',
              name: 'REPREVE',
              title: textFieldJson('REPREVE®'),
              description: richTextFieldJson(
                ' We use recycled polyester in our workwear. Used PET bottles are reused in the production of our clothing Pro Line.'
              ),
              logo: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/styles/medium/public/2020-07/reprevelogo.png.webp?itok=MEy1_UCn',
                width: 220,
                height: 103,
                alt: 'Repreve Logo',
              }),
            },
            {
              id: 'c4',
              name: 'DIN EN 14065 & DIN EN ISO 9001',
              title: textFieldJson('DIN EN 14065 & DIN EN ISO 9001'),
              description: richTextFieldJson(
                ' The hygiene management and quality management of our laundries are subject to the highest standards.'
              ),
              logo: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/styles/medium/public/2020-07/CWS%20Benefit%20Quality%203_0.png.webp?itok=yMMSyfjl',
                width: 58,
                height: 92,
                alt: 'Icon Qualität',
              }),
            },
          ],
        },
        sectionCta: linkFieldJson({
          href: '/en/healthcare/certificates',
          text: 'Our certificates',
        }),
        autoPlay: {
          jsonValue: {
            value: false,
          },
        },
      },
    },
  },
  ...overrides,
});
