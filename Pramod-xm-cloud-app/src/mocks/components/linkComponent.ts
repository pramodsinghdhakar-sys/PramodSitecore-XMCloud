// @ts-nocheck
import type { LinkComponentProps } from '@/components/LinkComponent/LinkComponent.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { linkFieldJson, textFieldJson, booleanField } from '@/mocks/fields';

export const createLinkComponentProps = (
  overrides: Partial<LinkComponentProps> = {}
): LinkComponentProps => ({
  rendering: createMockRendering('LinkComponent'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        linkText: textFieldJson('Discover our hygiene services'),
        destination: linkFieldJson({
          href: '/en/healthcare/services',
          text: 'Discover our hygiene services',
          linktype: 'internal',
        }),
        openInNewTab: {
          jsonValue: booleanField(false),
        },
        trackingId: textFieldJson('cta-hygiene-overview'),
      },
    },
  },
  ...overrides,
});

export const createLinkComponentMock = createLinkComponentProps;
