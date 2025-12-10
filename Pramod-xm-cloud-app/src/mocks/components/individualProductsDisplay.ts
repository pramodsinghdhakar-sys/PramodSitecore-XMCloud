// @ts-nocheck
import type { IndividualProductsDisplayProps } from '@/components/IndividualProductsDisplay/IndividualProductsDisplay.props';
import { textFieldJson, imageFieldJson } from '@/mocks/fields';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';

interface ProductDetail {
  productName: string;
  attributes: Array<{ text: string }>;
}

const PRODUCTS_BASE: ReadonlyArray<ProductDetail> = [
  {
    productName: 'Jacket',
    attributes: [
      { text: 'Available with/without cuffs' },
      { text: 'Sleeves adjustable by press-button' },
      { text: 'Inner left pocket' },
    ],
  },
];

const cloneProducts = (): ProductDetail[] => {
  return PRODUCTS_BASE.map((product) => ({
    productName: product.productName,
    attributes: product.attributes.map((attribute) => ({ ...attribute })),
  }));
};

export const createIndividualProductsDisplayProps = (
  overrides: Partial<IndividualProductsDisplayProps> = {}
): IndividualProductsDisplayProps => ({
  rendering: createMockRendering('IndividualProductsDisplay'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        sectionTitle: textFieldJson('Package includes'),
        productImage: imageFieldJson({
          src: 'https://www.cws.com/sites/default/files/styles/medium/public/2025-05/untitled_design_72.png.webp?itok=4K7CN7ia',
          width: 500,
          height: 500,
          alt: 'Product image',
        }),
        products: {
          targetItems: cloneProducts().map((product) => ({
            productName: textFieldJson(product.productName),
            attributes: {
              targetItems: product.attributes.map((attribute) => ({
                attribute: textFieldJson(attribute.text),
              })),
            },
          })),
        },
      },
    },
  },
  ...overrides,
});

export const createIndividualProductsDisplayMock = createIndividualProductsDisplayProps;
