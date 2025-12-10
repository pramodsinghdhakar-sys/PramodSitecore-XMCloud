// @ts-nocheck
import type { SearchResultsHeaderProps } from '@story-book/SearchResultsHeader/search-results-header.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { textFieldJson } from '@/mocks/fields';

export const createSearchResultsHeaderProps = (
  overrides: Partial<SearchResultsHeaderProps> = {}
): SearchResultsHeaderProps => ({
  rendering: createMockRendering('SearchResultsHeader'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        heading: textFieldJson('Your search results'),
        searchQuery: textFieldJson('wear'),
        totalResults: { jsonValue: { value: 386 } },
        filterButtonText: textFieldJson('Filter the results'),
      },
    },
  },
  ...overrides,
});

export const createSearchResultsHeaderMock = createSearchResultsHeaderProps;
