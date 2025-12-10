// @ts-nocheck
import type { LogosProps } from '@/components/Logos/Logos.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, textFieldJson } from '@/mocks/fields';

export const createLogosClaudeProps = (overrides: Partial<LogosProps> = {}): LogosProps => ({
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
                src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Red_Cross_logo.svg/320px-Red_Cross_logo.svg.png',
                width: 160,
                height: 80,
                alt: 'Red Cross',
              }),
              altText: textFieldJson('Red Cross'),
              link: linkFieldJson({
                href: 'https://www.redcross.org',
                text: 'Red Cross',
                target: '_blank',
              }),
            },
            {
              image: imageFieldJson({
                src: 'https://www.wear2wear.com/wp-content/uploads/2023/01/wear2wear-logo.svg',
                width: 160,
                height: 80,
                alt: 'wear2wear™',
              }),
              altText: textFieldJson('wear2wear™'),
              link: linkFieldJson({
                href: 'https://www.wear2wear.com',
                text: 'wear2wear™',
                target: '_blank',
              }),
            },
            {
              image: imageFieldJson({
                src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/OEKO-TEX_Logo.svg/320px-OEKO-TEX_Logo.svg.png',
                width: 160,
                height: 80,
                alt: 'OEKO-TEX®',
              }),
              altText: textFieldJson('OEKO-TEX®'),
              link: linkFieldJson({
                href: 'https://www.oeko-tex.com',
                text: 'OEKO-TEX®',
                target: '_blank',
              }),
            },
            {
              image: imageFieldJson({
                src: 'https://via.placeholder.com/160x80/4A90E2/FFFFFF?text=ISO+9001',
                width: 160,
                height: 80,
                alt: 'ISO 9001 Certified',
              }),
              altText: textFieldJson('ISO 9001 Certified'),
            },
            {
              image: imageFieldJson({
                src: 'https://via.placeholder.com/160x80/50C878/FFFFFF?text=EcoVadis',
                width: 160,
                height: 80,
                alt: 'EcoVadis Partner',
              }),
              altText: textFieldJson('EcoVadis Partner'),
              link: linkFieldJson({
                href: 'https://www.ecovadis.com',
                text: 'EcoVadis',
                target: '_blank',
              }),
            },
          ],
        },
      },
    },
  },
  ...overrides,
});

export const createLogosClaudeMock = createLogosClaudeProps;
export const createLogosProps = createLogosClaudeProps;

