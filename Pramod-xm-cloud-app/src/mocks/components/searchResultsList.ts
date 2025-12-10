// @ts-nocheck
import type { SearchResultsListProps } from '@story-book/SearchResultsList/search-results-list.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { textFieldJson, linkFieldJson, imageFieldJson } from '@/mocks/fields';

// Mock search results data based on the live website
export const mockSearchResultsListData = [
  {
    title: textFieldJson('Business wear'),
    url: linkFieldJson({
      href: '/en/workwear/workwear-selection/service-business-clothing/business-wear',
      text: 'Business wear',
      linktype: 'internal',
    }),
    description: textFieldJson('Modern and elegant business wear for him & her'),
    contentType: textFieldJson('Content'),
  },
  {
    title: textFieldJson('READY TO WEAR'),
    url: linkFieldJson({
      href: '/en/workwear/workwear-in-your-design/corporate-fashion/ready-to-wear',
      text: 'READY TO WEAR',
      linktype: 'internal',
    }),
    description: textFieldJson('First impression counts – don\'t leave anything to chance!'),
    contentType: textFieldJson('Content'),
  },
  {
    title: textFieldJson('IMAGE TO WEAR'),
    url: linkFieldJson({
      href: '/en/workwear/workwear-in-your-design/corporate-fashion/image-to-wear',
      text: 'IMAGE TO WEAR',
      linktype: 'internal',
    }),
    description: textFieldJson('A professional appearance – right down to the last stitch.'),
    contentType: textFieldJson('Content'),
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
    contentType: textFieldJson('Content'),
    thumbnail: imageFieldJson({
      src: 'https://via.placeholder.com/80x80',
      alt: 'Alpha Welding 1',
      width: '80',
      height: '80',
    }),
  },
  {
    title: textFieldJson('BrightHorizons: sustainable high-quality workwear basics'),
    url: linkFieldJson({
      href: '/en/workwear/products/basics',
      text: 'Workwear basics',
      linktype: 'internal',
    }),
    description: textFieldJson(
      'Discover uncompromising quality in basic workwear essentials like t-shirts, polo shirts, and sweatshirts from BrightHorizons. Choose from skin-friendly materials, optimal fit, and durable, sustainable clothing that lasts.'
    ),
    contentType: textFieldJson('Content'),
    thumbnail: imageFieldJson({
      src: 'https://via.placeholder.com/80x80',
      alt: 'BrightHorizons basics',
      width: '80',
      height: '80',
    }),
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
    contentType: textFieldJson('Content'),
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
    contentType: textFieldJson('Content'),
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
    contentType: textFieldJson('Content'),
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
    contentType: textFieldJson('Content'),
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
    contentType: textFieldJson('Content'),
  },
];

export const mockSuggestedResultsData = [
  {
    title: textFieldJson('Emission Calculator'),
    url: linkFieldJson({
      href: '/en/tools/emission-calculator',
      text: 'Emission Calculator',
      linktype: 'internal',
    }),
    contentType: textFieldJson('Content'),
  },
];

export const createSearchResultsListProps = (
  overrides: Partial<SearchResultsListProps> = {}
): SearchResultsListProps => ({
  rendering: createMockRendering('SearchResultsList'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        resultsTitle: textFieldJson('Results'),
        searchResults: mockSearchResultsListData,
        resultsPerPage: { jsonValue: { value: 10 } },
        loadMoreText: textFieldJson('Load More'),
        showLoadMore: { jsonValue: { value: true } },
        noResultsMessage: textFieldJson('Your search returned no hit.'),
        noResultsHelperText: textFieldJson(
          'Please check the spelling or try again with a more general term.'
        ),
        suggestionsHeading: textFieldJson('You might be interested in...'),
        suggestedResults: mockSuggestedResultsData,
      },
    },
  },
  ...overrides,
});

export const createSearchResultsListMock = createSearchResultsListProps;
