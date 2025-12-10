// @ts-nocheck
import type { HorizontalTeaserProps } from '@/components/HorizontalTeaser/horizontal-teaser.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import {
  booleanField,
  imageFieldJson,
  linkFieldJson,
  textFieldJson,
  richTextFieldJson,
} from '@/mocks/fields';

export const createHorizontalTeaserProps = (
  overrides: Partial<HorizontalTeaserProps> = {}
): HorizontalTeaserProps => ({
  rendering: createMockRendering('HorizontalTeaser'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        eyebrow: textFieldJson('Partner'),
        headline: textFieldJson('Textile recycling with wear2wear™'),
        description: richTextFieldJson(
          '<p>CWS is the main partner in the European industrial alliance wear2wear™. Our common goal is to close the textile cycle and avoid waste by recycling old clothing.</p>'
        ),
        image: imageFieldJson({
          src: 'https://www.cws.com/sites/default/files/styles/photoswipe/public/2020-03/wear2wear.jpg.webp?itok=WaAMojIU',
          width: 502,
          height: 502,
          alt: 'Corporate Fashion: wear2wear™',
        }),
        imagePositionLeft: {
          jsonValue: booleanField(true),
        },
        primaryCta: linkFieldJson({
          href: 'https://www.wear2wear.org/de/',
          text: 'More about wear2wear™',
        }),
        // No secondary CTA for this design
        secondaryCta: undefined as any,
      },
    },
  },
  ...overrides,
});

export const createHorizontalTeaserMock = createHorizontalTeaserProps;
