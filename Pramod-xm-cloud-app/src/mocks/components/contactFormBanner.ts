// @ts-nocheck
import type { ContactFormBannerProps } from '@/components/ContactFormBanner/ContactFormBanner.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { linkFieldJson, textFieldJson } from '@/mocks/fields';

export const createContactFormBannerMock = (
  overrides: Partial<ContactFormBannerProps> = {}
): ContactFormBannerProps => ({
  rendering: createMockRendering('ContactFormBanner'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('Take Your Career as Far as You Can Imagine'),
        description: textFieldJson(
          'Pursue a path of passion, build a career of possibilities, and work with purpose to make a difference. One child, one family, and one organization at a time.'
        ),
        primaryCta: linkFieldJson({
          href: 'https://careers.brighthorizons.com/',
          text: 'Request a free offer',
          linktype: 'external',
        }),
        phoneNumber: textFieldJson('+49 6103 3093333'),
        backgroundTheme: textFieldJson('yellow'),
      },
    },
  },
  ...overrides,
});
