// @ts-nocheck
'use client';

import { useMemo } from 'react';
import { Text, useSitecore, type Field, type ImageField } from '@sitecore-content-sdk/nextjs';

import styles from './ImageGallery.module.scss';
import type { ImageGalleryProps } from './ImageGallery.props';

import { Default as ImageWrapper } from '@components/image/ImageWrapper';
import { cn } from '@/lib/utils';
import { NoDataFallback } from '@/utils/NoDataFallback';

type SafeField<T> = Field<T> | undefined;

interface GalleryImage {
  image?: ImageField;
  caption?: SafeField<string>;
  altText?: SafeField<string>;
}

const hasRenderableImages = (items: GalleryImage[]): boolean =>
  items.some((item) => Boolean(item.image?.value?.src));

const getFieldText = (field?: SafeField<string>): string | undefined => {
  const raw = field?.value;
  return typeof raw === 'string' ? raw.trim() : undefined;
};

const getImageAlt = (image: GalleryImage, index: number): string => {
  return (
    getFieldText(image.altText) ||
    (typeof image.image?.value?.alt === 'string' ? image.image.value.alt.trim() : undefined) ||
    getFieldText(image.caption) ||
    `Gallery image ${index + 1}`
  );
};

const ImageGallery: React.FC<ImageGalleryProps> = (props) => {
  const { fields, rendering } = props;
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;

  const datasource = fields?.data?.datasource;
  const titleField = datasource?.title?.jsonValue;
  const galleryItems = datasource?.galleryImages?.targetItems ?? [];

  const galleryImages: GalleryImage[] = useMemo(
    () =>
      galleryItems.map((item) => ({
        image: item.image?.jsonValue,
        caption: item.caption?.jsonValue,
        altText: item.altText?.jsonValue,
      })),
    [galleryItems],
  );

  // Render a simple 3-image grid only (no arrows, thumbnails, dots or lightbox)

  if (!datasource || (!hasRenderableImages(galleryImages) && !isEditing)) {
    return <NoDataFallback componentName={rendering?.componentName ?? 'ImageGallery'} />;
  }

  return (
    <section
      className={cn(
        'flex flex-col w-full font-sans',
        styles.gallery,
        'component',
        'image-gallery'
      )}
      data-component="ImageGallery"
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-3 gap-6 items-start">
          {galleryImages.slice(0, 3).map((image, index) => (
            <div className={cn('min-w-0', styles.gridItem)} key={`gallery-grid-${index}`}>
              <ImageWrapper
                className={cn('w-full h-full', styles.image)}
                wrapperClass={cn('w-full aspect-video overflow-hidden', styles.imageWrapper)}
                image={image.image}
                alt={getImageAlt(image, index)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageGallery;
