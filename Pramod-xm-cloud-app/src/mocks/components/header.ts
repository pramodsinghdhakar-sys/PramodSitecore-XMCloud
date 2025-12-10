// @ts-nocheck
import type { HeaderProps } from '@/components/Header/Header.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, richTextFieldJson, textFieldJson } from '@/mocks/fields';

export const createHeaderProps = (overrides: Partial<HeaderProps> = {}): HeaderProps => ({
  rendering: createMockRendering('Header'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        logo: imageFieldJson({
          src: 'https://www.cws.com/themes/custom/cws_theme/assets/images/logo.svg',
          alt: 'CWS Logo',
          width: 180,
          height: 48,
        }),
        languageDrawer: {
          targetItem: {
            id: 'language-drawer-id',
            url: '/language-drawer',
            name: 'Language Drawer',
          },
        },
        topNavigationItems: {
          targetItems: [
            {
              menuTitle: textFieldJson('Workwear'),
              destination: linkFieldJson({ href: '/en/workwear', text: 'Workwear' }),
              externalTarget: { jsonValue: { value: false } },
            },
            {
              menuTitle: textFieldJson('Hygiene'),
              destination: linkFieldJson({ href: '/en/hygiene', text: 'Hygiene' }),
              externalTarget: { jsonValue: { value: false } },
            },
            {
              menuTitle: textFieldJson('Healthcare'),
              destination: linkFieldJson({ href: '/en/healthcare', text: 'Healthcare' }),
              externalTarget: { jsonValue: { value: false } },
            },
            {
              menuTitle: textFieldJson('Cleanrooms'),
              destination: linkFieldJson({ href: '/en/cleanrooms', text: 'Cleanrooms' }),
              externalTarget: { jsonValue: { value: false } },
            },
            {
              menuTitle: textFieldJson('Floorcare'),
              destination: linkFieldJson({ href: '/en/floorcare', text: 'Floorcare' }),
              externalTarget: { jsonValue: { value: false } },
            },
          ],
        },
        menuNavigation: {
          targetItems: [
            {
              groupTitle: textFieldJson('Workwear Services'),
              introCopy: richTextFieldJson(
                '<p>Professional workwear solutions for every industry</p>',
              ),
              links: {
                targetItems: [
                  {
                    linkText: textFieldJson('Rental Service'),
                    linkTarget: linkFieldJson({
                      href: '/en/workwear/rental',
                      text: 'Rental Service',
                    }),
                    highlightState: { jsonValue: { value: true } },
                  },
                  {
                    linkText: textFieldJson('Purchase Options'),
                    linkTarget: linkFieldJson({
                      href: '/en/workwear/purchase',
                      text: 'Purchase Options',
                    }),
                    highlightState: { jsonValue: { value: false } },
                  },
                  {
                    linkText: textFieldJson('Custom Solutions'),
                    linkTarget: linkFieldJson({
                      href: '/en/workwear/custom',
                      text: 'Custom Solutions',
                    }),
                    highlightState: { jsonValue: { value: false } },
                  },
                ],
              },
            },
            {
              groupTitle: textFieldJson('Hygiene Solutions'),
              introCopy: richTextFieldJson('<p>Complete hygiene management systems</p>'),
              links: {
                targetItems: [
                  {
                    linkText: textFieldJson('Washroom Services'),
                    linkTarget: linkFieldJson({
                      href: '/en/hygiene/washroom',
                      text: 'Washroom Services',
                    }),
                    highlightState: { jsonValue: { value: false } },
                  },
                  {
                    linkText: textFieldJson('Hygiene Systems'),
                    linkTarget: linkFieldJson({
                      href: '/en/hygiene/systems',
                      text: 'Hygiene Systems',
                    }),
                    highlightState: { jsonValue: { value: true } },
                  },
                  {
                    linkText: textFieldJson('Air Fresheners'),
                    linkTarget: linkFieldJson({ href: '/en/hygiene/air', text: 'Air Fresheners' }),
                    highlightState: { jsonValue: { value: false } },
                  },
                ],
              },
            },
            {
              groupTitle: textFieldJson('Healthcare Products'),
              introCopy: richTextFieldJson('<p>Medical-grade protective equipment</p>'),
              links: {
                targetItems: [
                  {
                    linkText: textFieldJson('Medical Textiles'),
                    linkTarget: linkFieldJson({
                      href: '/en/healthcare/textiles',
                      text: 'Medical Textiles',
                    }),
                    highlightState: { jsonValue: { value: false } },
                  },
                  {
                    linkText: textFieldJson('Protective Equipment'),
                    linkTarget: linkFieldJson({
                      href: '/en/healthcare/protective',
                      text: 'Protective Equipment',
                    }),
                    highlightState: { jsonValue: { value: true } },
                  },
                ],
              },
            },
            {
              groupTitle: textFieldJson('Cleanroom Solutions'),
              introCopy: richTextFieldJson(
                '<p>Contamination control for critical environments</p>',
              ),
              links: {
                targetItems: [
                  {
                    linkText: textFieldJson('Cleanroom Garments'),
                    linkTarget: linkFieldJson({
                      href: '/en/cleanrooms/garments',
                      text: 'Cleanroom Garments',
                    }),
                    highlightState: { jsonValue: { value: true } },
                  },
                  {
                    linkText: textFieldJson('Cleanroom Services'),
                    linkTarget: linkFieldJson({
                      href: '/en/cleanrooms/services',
                      text: 'Cleanroom Services',
                    }),
                    highlightState: { jsonValue: { value: false } },
                  },
                ],
              },
            },
            {
              groupTitle: textFieldJson('Floorcare Services'),
              introCopy: richTextFieldJson('<p>Professional floor cleaning and maintenance</p>'),
              links: {
                targetItems: [
                  {
                    linkText: textFieldJson('Entrance Mats'),
                    linkTarget: linkFieldJson({
                      href: '/en/floorcare/mats',
                      text: 'Entrance Mats',
                    }),
                    highlightState: { jsonValue: { value: false } },
                  },
                  {
                    linkText: textFieldJson('Floor Cleaning'),
                    linkTarget: linkFieldJson({
                      href: '/en/floorcare/cleaning',
                      text: 'Floor Cleaning',
                    }),
                    highlightState: { jsonValue: { value: true } },
                  },
                ],
              },
            },
          ],
        },
      },
    },
  },
  ...overrides,
});
export const createHeaderMock = createHeaderProps;
