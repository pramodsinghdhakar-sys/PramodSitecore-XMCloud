// @ts-nocheck
import type { ImageGalleryProps } from '@/components_claude/ImageGallery/ImageGallery.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, textFieldJson } from '@/mocks/fields';

const galleryImageMocks = [
  {
    image: imageFieldJson({
      src: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=1600&q=80',
      width: 1600,
      height: 900,
      alt: 'Industrial laundry facility with large washing machines',
    }),
    caption: textFieldJson('State-of-the-art washing facility'),
    altText: textFieldJson('Industrial laundry facility with large washing machines'),
  },
  {
    image: imageFieldJson({
      src: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=1600&q=80',
      width: 1600,
      height: 900,
      alt: 'Quality inspection station with detailed garment check',
    }),
    caption: textFieldJson('Thorough quality inspection process'),
    altText: textFieldJson('Quality inspection station with detailed garment check'),
  },
  {
    image: imageFieldJson({
      src: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1600&q=80',
      width: 1600,
      height: 900,
      alt: 'Delivery fleet ready for service',
    }),
    caption: textFieldJson('Reliable delivery fleet'),
    altText: textFieldJson('Delivery fleet ready for service'),
  },
  {
    image: imageFieldJson({
      src: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1600&q=80',
      width: 1600,
      height: 900,
      alt: 'Professional workwear on display',
    }),
    caption: textFieldJson('Premium quality workwear'),
    altText: textFieldJson('Professional workwear on display'),
  },
  {
    image: imageFieldJson({
      src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&q=80',
      width: 1600,
      height: 900,
      alt: 'Team collaboration in modern workspace',
    }),
    caption: textFieldJson('Expert team at work'),
    altText: textFieldJson('Team collaboration in modern workspace'),
  },
  {
    image: imageFieldJson({
      src: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&q=80',
      width: 1600,
      height: 900,
      alt: 'Advanced textile processing equipment',
    }),
    caption: textFieldJson('Advanced processing technology'),
    altText: textFieldJson('Advanced textile processing equipment'),
  },
];

export const createImageGalleryClaudeProps = (
  overrides: Partial<ImageGalleryProps> = {}
): ImageGalleryProps => ({
  rendering: createMockRendering('ImageGallery'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('Inside the laundry process'),
        galleryImages: {
          targetItems: galleryImageMocks,
        },
        enableThumbnails: {
          jsonValue: {
            value: true,
          },
        },
        loopSlides: {
          jsonValue: {
            value: true,
          },
        },
      },
    },
  },
  ...overrides,
});

export const createImageGalleryClaudeMock = createImageGalleryClaudeProps;
