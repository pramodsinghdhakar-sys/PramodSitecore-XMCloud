// @ts-nocheck
import type { SearchFilterPopupProps } from '@components/SearchFilterPopup/search-filter-popup.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { createSearchFilterPanelMock } from './searchFilterPanel';

export const createSearchFilterPopupProps = (
  overrides: Partial<SearchFilterPopupProps> = {}
): SearchFilterPopupProps => ({
  rendering: createMockRendering('SearchFilterPopup'),
  params: createMockParams(),
  filterPanelProps: createSearchFilterPanelMock(),
  triggerButtonText: 'Filter the results',
  ...overrides,
});

export const createSearchFilterPopupMock = createSearchFilterPopupProps;
