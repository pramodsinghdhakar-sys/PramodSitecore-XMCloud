// @ts-nocheck
import type { WorkwearShopSearchbarProps } from '@story-book/WorkwearShopSearchbar/workwear-shop-searchbar.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { booleanField, linkFieldJson, textFieldJson, imageFieldJson } from '@/mocks/fields';

export const createWorkwearShopSearchbarProps = (
  overrides: Partial<WorkwearShopSearchbarProps> = {},
): WorkwearShopSearchbarProps => ({
  rendering: createMockRendering('WorkwearShopSearchbar'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        placeholderText: textFieldJson('Suche nach Produkten, Kategorien...'),
        searchButtonText: textFieldJson('Suchen'),
        searchActionUrl: linkFieldJson({
          href: '/search',
          text: 'Search',
          linktype: 'internal',
        }),
        searchInputName: textFieldJson('q'),
        headingText: textFieldJson('Was suchst du?'),
        subheadingText: textFieldJson('Durchsuche unser gesamtes Sortiment'),
        showSuggestions: { jsonValue: booleanField(true) },
        suggestionsMinimumCharacters: { jsonValue: { value: 2 } },
        popularSearches: [
          {
            searchTerm: textFieldJson('Arbeitsjacken'),
            searchUrl: linkFieldJson({
              href: '/collections/arbeitsjacken',
              text: 'Arbeitsjacken',
              linktype: 'internal',
            }),
          },
          {
            searchTerm: textFieldJson('Sicherheitsschuhe'),
            searchUrl: linkFieldJson({
              href: '/collections/sicherheitsschuhe',
              text: 'Sicherheitsschuhe',
              linktype: 'internal',
            }),
          },
          {
            searchTerm: textFieldJson('Warnwesten'),
            searchUrl: linkFieldJson({
              href: '/collections/warnwesten',
              text: 'Warnwesten',
              linktype: 'internal',
            }),
          },
        ],
        quickCategoryFilters: [
          {
            categoryName: textFieldJson('Herren'),
            categoryUrl: linkFieldJson({
              href: '/collections/herren',
              text: 'Herren',
              linktype: 'internal',
            }),
            categoryIcon: imageFieldJson({
              src: 'https://via.placeholder.com/64',
              alt: 'Herren',
            }),
          },
          {
            categoryName: textFieldJson('Damen'),
            categoryUrl: linkFieldJson({
              href: '/collections/damen',
              text: 'Damen',
              linktype: 'internal',
            }),
            categoryIcon: imageFieldJson({
              src: 'https://via.placeholder.com/64',
              alt: 'Damen',
            }),
          },
        ],
        backgroundColor: textFieldJson('white'),
        componentWidth: textFieldJson('contained'),
        ariaLabel: textFieldJson('Produktsuche'),
      },
    },
  },
  ...overrides,
});

export const createWorkwearShopSearchbarMock = createWorkwearShopSearchbarProps;
