// @ts-nocheck
import type { Field, ImageField } from '@sitecore-content-sdk/nextjs';

import type { ComponentProps } from '@/lib/component-props';

export interface GalleryImageItemFields {
  image?: {
    jsonValue?: ImageField;
  };
  caption?: {
    jsonValue?: Field<string>;
  };
  altText?: {
    jsonValue?: Field<string>;
  };
}

interface ImageGalleryDatasource {
  title?: {
    jsonValue?: Field<string>;
  };
  galleryImages?: {
    targetItems?: GalleryImageItemFields[];
  };
  enableThumbnails?: {
    jsonValue?: Field<boolean>;
  };
  loopSlides?: {
    jsonValue?: Field<boolean>;
  };
}

export interface ImageGalleryFields {
  data?: {
    datasource?: ImageGalleryDatasource;
  };
}

export interface ImageGalleryProps extends ComponentProps {
  fields: ImageGalleryFields;
}
