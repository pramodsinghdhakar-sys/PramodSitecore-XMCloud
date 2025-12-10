// @ts-nocheck
import type { SearchResultsProps } from '@components/SearchResults/search-results.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { textFieldJson, linkFieldJson } from '@/mocks/fields';

// Mock search results data based on the live website
export const mockSearchResultsData = [
  {
    title: textFieldJson('Business wear'),
    url: linkFieldJson({
      href: '/en/workwear/workwear-selection/service-business-clothing/business-wear',
      text: 'Business wear',
      linktype: 'internal',
    }),
    description: textFieldJson('Modern and elegant business wear for him & her'),
    contentType: textFieldJson('Page'),
  },
  {
    title: textFieldJson('READY TO WEAR'),
    url: linkFieldJson({
      href: '/en/workwear/workwear-in-your-design/corporate-fashion/ready-to-wear',
      text: 'READY TO WEAR',
      linktype: 'internal',
    }),
    description: textFieldJson('First impression counts – don\'t leave anything to chance!'),
    contentType: textFieldJson('Page'),
  },
  {
    title: textFieldJson('IMAGE TO WEAR'),
    url: linkFieldJson({
      href: '/en/workwear/workwear-in-your-design/corporate-fashion/image-to-wear',
      text: 'IMAGE TO WEAR',
      linktype: 'internal',
    }),
    description: textFieldJson('A professional appearance – right down to the last stitch.'),
    contentType: textFieldJson('Page'),
  },
  {
    title: textFieldJson('Alpha Welding 1: Welding garments functional and comfortable to wear'),
    url: linkFieldJson({
      href: '/en/workwear/workwear-selection/ppe/welding/alpha-welding-1',
      text: 'Alpha Welding 1',
      linktype: 'internal',
    }),
    description: textFieldJson(
      'Welding protective clothing made of 100 percent flame-resistant cotton with Proban finish'
    ),
    contentType: textFieldJson('Product'),
  },
  {
    title: textFieldJson('BrightHorizons: sustainable high-quality workwear basics'),
    url: linkFieldJson({
      href: '/en/workwear/products/basics',
      text: 'Workwear basics',
      linktype: 'internal',
    }),
    description: textFieldJson(
      'Discover our sustainable and high-quality workwear basics collection'
    ),
    contentType: textFieldJson('Page'),
  },
  {
    title: textFieldJson('Automotive workwear'),
    url: linkFieldJson({
      href: '/en/workwear/sectors/automotive-workwear',
      text: 'Automotive workwear',
      linktype: 'internal',
    }),
    description: textFieldJson(
      'Workshop, sales or administration: we have the right workwear for your team. Discover our automotive workwear now!'
    ),
    contentType: textFieldJson('Page'),
  },
  {
    title: textFieldJson('Fair, sustainable workwear'),
    url: linkFieldJson({
      href: '/en/workwear/about-us/sustainable-workwear',
      text: 'Fair, sustainable workwear',
      linktype: 'internal',
    }),
    description: textFieldJson(
      'Because what you wear at work represents your company and what you stand for!'
    ),
    contentType: textFieldJson('Page'),
  },
  {
    title: textFieldJson('Clean and safe workwear'),
    url: linkFieldJson({
      href: '/en/workwear/products',
      text: 'Clean and safe workwear',
      linktype: 'internal',
    }),
    description: textFieldJson(
      'BrightHorizons provides durable, high quality work clothing for many different industries. Our all-round service includes hygienic washing and professional repairs, as well as delivery.'
    ),
    contentType: textFieldJson('Page'),
  },
  {
    title: textFieldJson('Workwear for trade, industry and retail'),
    url: linkFieldJson({
      href: '/en/workwear/sectors',
      text: 'Workwear for trade, industry and retail',
      linktype: 'internal',
    }),
    description: textFieldJson(
      'High-quality workwear that is comfortable to wear is essential for professions in trade, crafts and industry.'
    ),
    contentType: textFieldJson('Page'),
  },
  {
    title: textFieldJson('Fashion made from BrightHorizons'),
    url: linkFieldJson({
      href: '/en/workwear/knowledge-hub/news/mode-aus-cws-berufskleidung',
      text: 'Fashion made from BrightHorizons',
      linktype: 'internal',
    }),
    description: textFieldJson(
      'Upcycling | Recycled Workwear | Fashion from Workwear | Designer Recycled BrightHorizons'
    ),
    contentType: textFieldJson('Article'),
  },
];

export const createSearchResultsProps = (
  overrides: Partial<SearchResultsProps> = {}
): SearchResultsProps => ({
  rendering: createMockRendering('SearchResults'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        heading: textFieldJson('Your search results'),
        searchQuery: textFieldJson('wear'),
        totalResults: { jsonValue: { value: 386 } },
        resultsPerPage: { jsonValue: { value: 10 } },
        currentPage: { jsonValue: { value: 1 } },
        searchResults: mockSearchResultsData,
        loadMoreText: textFieldJson('Load More'),
        showLoadMore: { jsonValue: { value: true } },
        noResultsMessage: textFieldJson('No results found for your search.'),
      },
    },
  },
  ...overrides,
});

export const createSearchResultsMock = createSearchResultsProps;
