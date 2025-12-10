// @ts-nocheck
import type { IndustrySectorTeaserProps } from '../../components/IndustrySectorTeaser/industry-sector-teaser.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, textFieldJson } from '@/mocks/fields';

export const createIndustrySectorTeaserProps = (
  overrides: Partial<IndustrySectorTeaserProps> = {}
): IndustrySectorTeaserProps => ({
  rendering: createMockRendering('IndustrySectorTeaser'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('Construction industry'),
        ctaLink: linkFieldJson({
          href: 'https://www.cws.com/en/workwear/sectors/construction',
          text: 'Discover it',
        }),
        image: imageFieldJson({
          src: 'https://www.cws.com/sites/default/files/styles/teaser_image_600_x_600_/public/2024-11/1008760-01%20CWS%20WW%20Safety%20Multinorm%20Standard%20HV_0060_0.jpg.webp?itok=GQBAEDWT',
          width: 425,
          height: 319,
          alt: 'Construction workers on site wearing safety gear',
        }),
        ctaText: textFieldJson('Discover it'),
        themeTag: textFieldJson('workwear'),
      },
    },
  },
  ...overrides,
});

export const createIndustrySectorTeaserMock = createIndustrySectorTeaserProps;