// @ts-nocheck
import type { HeaderSearchBarProps } from '@story-book/HeaderSearchBar/header-search-bar.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { booleanField, linkFieldJson, textFieldJson } from '@/mocks/fields';

export const createHeaderSearchBarProps = (
  overrides: Partial<HeaderSearchBarProps> = {},
): HeaderSearchBarProps => ({
  rendering: createMockRendering('HeaderSearchBar'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        placeholderText: textFieldJson('Search keyword...'),
        searchButtonText: textFieldJson('Search'),
        searchActionUrl: linkFieldJson({
          href: '/en/search',
          text: 'Search results',
          linktype: 'internal',
        }),
        searchInputName: textFieldJson('query'),
        autocompleteEnabled: { jsonValue: booleanField(true) },
        ariaLabel: textFieldJson('Site search'),
        initialState: textFieldJson('Hidden'),
        animationDuration: { jsonValue: { value: 300 } },
      },
    },
  },
  ...overrides,
});

export const createHeaderSearchBarMock = createHeaderSearchBarProps;
