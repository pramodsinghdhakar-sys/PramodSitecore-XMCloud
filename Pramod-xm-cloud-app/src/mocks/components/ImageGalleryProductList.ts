// @ts-nocheck
import type { ImageGalleryProductListProps } from '@/components/ImageGalleryProductList/ImageGalleryProductList.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { textFieldJson, linkFieldJson, imageFieldJson } from '@/mocks/fields';

export const createImageGalleryProductListMock = (
  overrides: Partial<ImageGalleryProductListProps> = {}
): ImageGalleryProductListProps => ({
  rendering: createMockRendering('ImageGalleryProductList'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('Image impressions'),
        galleryItems: {
          results: [
            {
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1400&auto=format&fit=crop&q=80',
                width: 1400,
                height: 880,
                alt: 'Construction worker on site',
              }),
              altText: textFieldJson('Construction worker on site'),
              caption: textFieldJson('Construction site'),
            },
            {
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1400&auto=format&fit=crop&q=80',
                width: 1400,
                height: 880,
                alt: 'Worker in locker room',
              }),
              altText: textFieldJson('Worker in locker room'),
              caption: textFieldJson('Locker room'),
            },
            {
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=1400&auto=format&fit=crop&q=80',
                width: 1400,
                height: 880,
                alt: 'Close-up of workwear fabric detail',
              }),
              altText: textFieldJson('Close-up of workwear fabric detail'),
              caption: textFieldJson('Laundry detail'),
            },
            {
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1400&auto=format&fit=crop&q=80',
                width: 1400,
                height: 880,
                alt: 'Industrial workplace',
              }),
              altText: textFieldJson('Industrial workplace'),
              caption: textFieldJson('Industrial setting'),
            },
          ],
        },
        ctaLink: linkFieldJson({
          href: '/en/workwear/products',
          text: 'Explore the collection',
        }),
        ctaText: textFieldJson('Explore the collection'),
      },
    },
  },
  ...overrides,
});
