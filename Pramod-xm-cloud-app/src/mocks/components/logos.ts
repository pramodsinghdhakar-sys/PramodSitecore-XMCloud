// @ts-nocheck
import type { LogosProps } from '@/components/Logos/Logos.props';
import { imageFieldJson, linkFieldJson, textFieldJson } from '@/mocks/fields';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';

export const createLogosProps = (overrides: Partial<LogosProps> = {}): LogosProps => ({
  rendering: createMockRendering('Logos'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('Trusted by leading healthcare partners'),
        logos: {
          targetItems: [
            {
              image: imageFieldJson({
                src: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Red_Cross_logo.svg',
                alt: 'Red Cross',
                width: 160,
                height: 100,
              }),
              altText: textFieldJson('German Red Cross'),
              link: linkFieldJson({
                href: 'https://www.drk.de/',
                text: 'German Red Cross',
                target: '_blank',
              }),
            },
            {
              image: imageFieldJson({
                src: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Eco_label_blueangel.svg',
                alt: 'Blue Angel certification',
                width: 160,
                height: 100,
              }),
              altText: textFieldJson('Blue Angel certification'),
            },
            {
              image: imageFieldJson({
                src: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Oeko-tex-logo.svg',
                alt: 'OEKO-TEX Standard 100',
                width: 160,
                height: 100,
              }),
              altText: textFieldJson('OEKO-TEX® Standard 100'),
              link: linkFieldJson({
                href: 'https://www.oekotex.com/',
                text: 'OEKO-TEX',
                target: '_blank',
              }),
            },
            {
              image: imageFieldJson({
                src: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Wear2wear_logo.svg',
                alt: 'wear2wear',
                width: 160,
                height: 100,
              }),
              altText: textFieldJson('wear2wear™ initiative'),
            },
            {
              image: imageFieldJson({
                src: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/European_Commission.svg',
                alt: 'European Commission partnership',
                width: 160,
                height: 100,
              }),
              altText: textFieldJson('European Commission partnership'),
            },
          ],
        },
      },
    },
  },
  ...overrides,
});

export const createLogosMock = createLogosProps;
