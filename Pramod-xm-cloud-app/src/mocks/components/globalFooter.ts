// @ts-nocheck
import type { GlobalFooterProps as LegacyGlobalFooterProps } from '@components_codex/GlobalFooter/global-footer.props';
import type {
  GlobalFooterProps as GlobalFooterComponentProps,
  UtilityLink,
} from '@/components/GlobalFooter/GlobalFooter.props';
import { textFieldJson, linkFieldJson, booleanField } from '@/mocks/fields';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';

const UTILITY_LINKS_BASE: ReadonlyArray<UtilityLink> = [
  {
    text: 'Imprint',
    href: '/en/imprint',
  },
  {
    text: 'Privacy Policy',
    href: '/en/privacy-policy',
  },
  {
    text: 'Cookie Settings',
    href: '#cookie-settings',
    openInNewTab: true,
  },
];

const cloneUtilityLinks = (): UtilityLink[] => {
  return UTILITY_LINKS_BASE.map((link) => ({ ...link }));
};

export const createGlobalFooterComponentProps = (
  overrides: Partial<GlobalFooterComponentProps> = {}
): GlobalFooterComponentProps => ({
  copyright: '© 2024 CWS International GmbH',
  utilityLinks: cloneUtilityLinks(),
  ...overrides,
});

export const createGlobalFooterProps = (
  overrides: Partial<LegacyGlobalFooterProps> = {}
): LegacyGlobalFooterProps => ({
  rendering: createMockRendering('GlobalFooter'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        copyright: textFieldJson('© 2024 CWS International GmbH'),
        utilityLinks: {
          targetItems: cloneUtilityLinks().map((link) => ({
            linkText: textFieldJson(link.text),
            destination: linkFieldJson({
              href: link.href,
              text: link.text,
              linktype: link.href.startsWith('/') ? 'internal' : 'external',
              target: link.openInNewTab ? '_blank' : undefined,
            }),
            openInNewTab: {
              jsonValue: booleanField(Boolean(link.openInNewTab)),
            },
          })),
        },
      },
    },
  },
  ...overrides,
});

export const createGlobalFooterMock = createGlobalFooterProps;
