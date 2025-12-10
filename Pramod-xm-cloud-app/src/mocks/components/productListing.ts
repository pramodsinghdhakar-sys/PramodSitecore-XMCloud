// @ts-nocheck
import type { ProductListingProps } from '@story-book/ProductListing/product-listing.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { textFieldJson, imageFieldJson, linkFieldJson } from '@/mocks/fields';

// Mock filter options
export const mockGroupingOptions = [
  {
    label: textFieldJson('Acode'),
    value: textFieldJson('acode'),
  },
  {
    label: textFieldJson('BrightHorizons 220 Days'),
    value: textFieldJson('brighthorizons-220-days'),
  },
  {
    label: textFieldJson('BrightHorizons Alpha HighVis'),
    value: textFieldJson('brighthorizons-alpha-highvis'),
  },
  {
    label: textFieldJson('BrightHorizons Basic'),
    value: textFieldJson('brighthorizons-basic'),
  },
];

export const mockCategoryOptions = [
  {
    label: textFieldJson('Shirts'),
    value: textFieldJson('shirts'),
  },
  {
    label: textFieldJson('Trousers'),
    value: textFieldJson('trousers'),
  },
  {
    label: textFieldJson('Jackets'),
    value: textFieldJson('jackets'),
  },
  {
    label: textFieldJson('Dungarees'),
    value: textFieldJson('dungarees'),
  },
];

export const mockColorOptions = [
  {
    label: textFieldJson('Black'),
    value: textFieldJson('black'),
  },
  {
    label: textFieldJson('Navy'),
    value: textFieldJson('navy'),
  },
  {
    label: textFieldJson('Grey'),
    value: textFieldJson('grey'),
  },
  {
    label: textFieldJson('High Vis Yellow'),
    value: textFieldJson('high-vis-yellow'),
  },
];

export const mockSexOptions = [
  {
    label: textFieldJson('Unisex'),
    value: textFieldJson('unisex'),
  },
  {
    label: textFieldJson('Men'),
    value: textFieldJson('men'),
  },
  {
    label: textFieldJson('Women'),
    value: textFieldJson('women'),
  },
];

// Use a real workwear stock image for all products
const workwearImageUrl = 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=800&q=80';

// Mock products
export const mockProducts = [
  {
    image: imageFieldJson({ src: workwearImageUrl, alt: 'Acode heavy pikétröja 1723 PIQ dam', width: 800, height: 800 }),
    title: textFieldJson('Acode heavy pikétröja 1723 PIQ dam'),
    link: linkFieldJson({ href: '/en/workwear/produkte/acode-heavy-piketroja-1723-piq-dam', text: 'Acode heavy pikétröja 1723 PIQ dam' }),
    category: textFieldJson('shirts'),
    color: textFieldJson('black'),
    sex: textFieldJson('women'),
    grouping: textFieldJson('acode'),
  },
  {
    image: imageFieldJson({ src: workwearImageUrl, alt: 'Acode heavy T-shirt 1912 HSJ', width: 800, height: 800 }),
    title: textFieldJson('Acode heavy T-shirt 1912 HSJ'),
    link: linkFieldJson({ href: '/en/workwear/produkte/acode-heavy-t-shirt-1912-hsj', text: 'Acode heavy T-shirt 1912 HSJ' }),
    category: textFieldJson('shirts'),
    color: textFieldJson('black'),
    sex: textFieldJson('men'),
    grouping: textFieldJson('acode'),
  },
  {
    image: imageFieldJson({ src: workwearImageUrl, alt: 'Acode heavy T-shirt 1917 HSJ dam', width: 800, height: 800 }),
    title: textFieldJson('Acode heavy T-shirt 1917 HSJ dam'),
    link: linkFieldJson({ href: '/en/workwear/produkte/acode-heavy-t-shirt-1917-hsj-dam', text: 'Acode heavy T-shirt 1917 HSJ dam' }),
    category: textFieldJson('shirts'),
    color: textFieldJson('black'),
    sex: textFieldJson('women'),
    grouping: textFieldJson('acode'),
  },
  {
    image: imageFieldJson({ src: workwearImageUrl, alt: 'BrightHorizons 220 Days: Trousers', width: 800, height: 800 }),
    title: textFieldJson('BrightHorizons 220 Days: Trousers'),
    link: linkFieldJson({ href: '/en/workwear/produkte/brighthorizons-220-days-trousers', text: 'BrightHorizons 220 Days: Trousers' }),
    category: textFieldJson('trousers'),
    color: textFieldJson('navy'),
    sex: textFieldJson('unisex'),
    grouping: textFieldJson('brighthorizons-220-days'),
  },
  {
    image: imageFieldJson({ src: workwearImageUrl, alt: 'BrightHorizons 220 Days: Trousers Ladies', width: 800, height: 800 }),
    title: textFieldJson('BrightHorizons 220 Days: Trousers Ladies'),
    link: linkFieldJson({ href: '/en/workwear/produkte/brighthorizons-220-days-trousers-ladies', text: 'BrightHorizons 220 Days: Trousers Ladies' }),
    category: textFieldJson('trousers'),
    color: textFieldJson('navy'),
    sex: textFieldJson('women'),
    grouping: textFieldJson('brighthorizons-220-days'),
  },
  {
    image: imageFieldJson({ src: workwearImageUrl, alt: 'BrightHorizons 220 Days: Work Jacket', width: 800, height: 800 }),
    title: textFieldJson('BrightHorizons 220 Days: Work Jacket'),
    link: linkFieldJson({ href: '/en/workwear/produkte/brighthorizons-220-days-work-jacket', text: 'BrightHorizons 220 Days: Work Jacket' }),
    category: textFieldJson('jackets'),
    color: textFieldJson('navy'),
    sex: textFieldJson('unisex'),
    grouping: textFieldJson('brighthorizons-220-days'),
  },
  {
    image: imageFieldJson({ src: workwearImageUrl, alt: 'BrightHorizons Alpha HighVis: Dungarees', width: 800, height: 800 }),
    title: textFieldJson('BrightHorizons Alpha HighVis: Dungarees'),
    link: linkFieldJson({ href: '/en/workwear/produkte/brighthorizons-alpha-highvis-dungarees', text: 'BrightHorizons Alpha HighVis: Dungarees' }),
    category: textFieldJson('dungarees'),
    color: textFieldJson('high-vis-yellow'),
    sex: textFieldJson('unisex'),
    grouping: textFieldJson('brighthorizons-alpha-highvis'),
  },
  {
    image: imageFieldJson({ src: workwearImageUrl, alt: 'BrightHorizons Alpha HighVis: Dungarees', width: 800, height: 800 }),
    title: textFieldJson('BrightHorizons Alpha HighVis: Dungarees'),
    link: linkFieldJson({ href: '/en/workwear/produkte/brighthorizons-alpha-highvis-dungarees-0', text: 'BrightHorizons Alpha HighVis: Dungarees' }),
    category: textFieldJson('dungarees'),
    color: textFieldJson('high-vis-yellow'),
    sex: textFieldJson('unisex'),
    grouping: textFieldJson('brighthorizons-alpha-highvis'),
  },
  {
    image: imageFieldJson({ src: workwearImageUrl, alt: 'BrightHorizons Basic: Work Shirt', width: 800, height: 800 }),
    title: textFieldJson('BrightHorizons Basic: Work Shirt'),
    link: linkFieldJson({ href: '/en/workwear/produkte/brighthorizons-basic-work-shirt', text: 'BrightHorizons Basic: Work Shirt' }),
    category: textFieldJson('shirts'),
    color: textFieldJson('grey'),
    sex: textFieldJson('unisex'),
    grouping: textFieldJson('brighthorizons-basic'),
  },
  {
    image: imageFieldJson({ src: workwearImageUrl, alt: 'BrightHorizons Basic: Work Trousers', width: 800, height: 800 }),
    title: textFieldJson('BrightHorizons Basic: Work Trousers'),
    link: linkFieldJson({ href: '/en/workwear/produkte/brighthorizons-basic-work-trousers', text: 'BrightHorizons Basic: Work Trousers' }),
    category: textFieldJson('trousers'),
    color: textFieldJson('grey'),
    sex: textFieldJson('men'),
    grouping: textFieldJson('brighthorizons-basic'),
  },
  {
    image: imageFieldJson({ src: workwearImageUrl, alt: 'Acode: Winter Jacket', width: 800, height: 800 }),
    title: textFieldJson('Acode: Winter Jacket'),
    link: linkFieldJson({ href: '/en/workwear/produkte/acode-winter-jacket', text: 'Acode: Winter Jacket' }),
    category: textFieldJson('jackets'),
    color: textFieldJson('black'),
    sex: textFieldJson('unisex'),
    grouping: textFieldJson('acode'),
  },
  {
    image: imageFieldJson({ src: workwearImageUrl, alt: 'BrightHorizons 220 Days: Work Shirt', width: 800, height: 800 }),
    title: textFieldJson('BrightHorizons 220 Days: Work Shirt'),
    link: linkFieldJson({ href: '/en/workwear/produkte/brighthorizons-220-days-work-shirt', text: 'BrightHorizons 220 Days: Work Shirt' }),
    category: textFieldJson('shirts'),
    color: textFieldJson('navy'),
    sex: textFieldJson('men'),
    grouping: textFieldJson('brighthorizons-220-days'),
  },
];

export const createProductListingProps = (
  overrides: Partial<ProductListingProps> = {}
): ProductListingProps => ({
  rendering: createMockRendering('ProductListing'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        heading: textFieldJson('Find your product'),
        groupingLabel: textFieldJson('Product Grouping (Collections)'),
        categoryLabel: textFieldJson('Product Category'),
        colorLabel: textFieldJson('Available color'),
        sexLabel: textFieldJson('Sex'),
        loadMoreButtonText: textFieldJson('Show more products'),
        itemsPerPage: { jsonValue: { value: 8 } },
        groupingOptions: mockGroupingOptions,
        categoryOptions: mockCategoryOptions,
        colorOptions: mockColorOptions,
        sexOptions: mockSexOptions,
        products: mockProducts,
      },
    },
  },
  ...overrides,
});

export const createProductListingMock = createProductListingProps;
