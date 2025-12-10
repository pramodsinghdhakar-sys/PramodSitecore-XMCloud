// @ts-nocheck
import type { ProductTeaserGridProps } from '@components_codex/ProductTeaserGrid/product-teaser-grid.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, textFieldJson } from '@/mocks/fields';

interface MockOptions {
  itemCount?: number;
  withSummaries?: boolean;
  withFallbacks?: boolean;
}

const createProductTile = (index: number, withSummary: boolean, withFallback: boolean) => {
  const products = [
    {
      title: 'Workwear for Industry',
      summary: 'Durable and functional workwear designed for industrial environments.',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=80',
      alt: 'Industrial workwear collection',
      href: '/en/workwear/industry',
    },
    {
      title: 'High-visibility gear',
      summary: 'Safety-first high-vis clothing for hazardous work conditions.',
      image: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=900&q=80',
      alt: 'High-visibility safety workwear',
      href: '/en/workwear/high-visibility',
    },
    {
      title: 'Corporate fashion',
      summary: 'Professional business attire for modern corporate environments.',
      image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=900&q=80',
      alt: 'Corporate fashion collection',
      href: '/en/workwear/corporate',
    },
    {
      title: 'Healthcare uniforms',
      summary: 'Comfortable and hygienic uniforms for medical professionals.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900&q=80',
      alt: 'Healthcare uniform collection',
      href: '/en/workwear/healthcare',
    },
    {
      title: 'Food service apparel',
      summary: 'Hygienic and practical clothing for food industry workers.',
      image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=900&q=80',
      alt: 'Food service workwear',
      href: '/en/workwear/food-service',
    },
    {
      title: 'Cleanroom garments',
      summary: 'Ultra-clean protective garments for controlled environments.',
      image: 'https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=900&q=80',
      alt: 'Cleanroom protective garments',
      href: '/en/workwear/cleanroom',
    },
  ];

  const product = products[index % products.length]!;
  const fallbackImages = [
    'https://images.unsplash.com/photo-1514996937319-344454492b37?w=900&q=80',
    'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900&q=80',
    'https://images.unsplash.com/photo-1532960400001-95cd4a4f09ea?w=900&q=80',
  ];

  const shouldUseFallback = withFallback && index % 2 === 1;
  const fallbackImage = shouldUseFallback
    ? imageFieldJson({
        src: fallbackImages[index % fallbackImages.length]!,
        width: 900,
        height: 600,
        alt: `${product.title} alternative`,
      })
    : undefined;

  return {
    title: textFieldJson(product.title),
    summary: withSummary ? textFieldJson(product.summary) : undefined,
    cardImage: shouldUseFallback
      ? undefined
      : imageFieldJson({
          src: product.image,
          width: 900,
          height: 600,
          alt: product.alt,
        }),
    fallbackImage,
    ctaText: textFieldJson('Show details'),
    ctaLink: linkFieldJson({
      href: product.href,
      text: 'Show details',
    }),
    productReference: textFieldJson(`product-${index + 1}`),
    titleOverride: index % 3 === 0 ? textFieldJson(`${product.title} Highlights`) : undefined,
  };
};

export const createProductTeaserGridMock = (
  options: MockOptions = {}
): ProductTeaserGridProps => {
  const { itemCount = 3, withSummaries = false, withFallbacks = false } = options;
  const tiles = Array.from({ length: itemCount }, (_, i) =>
    createProductTile(i, withSummaries, withFallbacks)
  );

  return {
    rendering: createMockRendering('ProductTeaserGrid'),
    params: createMockParams(),
    fields: {
      data: {
        datasource: {
          sectionTitle: textFieldJson('Our workwear collections'),
          productTiles: {
            targetItems: tiles,
          },
        },
      },
    },
  };
};
