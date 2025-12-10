// @ts-nocheck
import type { ImageGalleryProps } from '@/components/ImageGallery/ImageGallery.props';
import {
  booleanField,
  imageFieldJson,
  textFieldJson,
} from '@/mocks/fields';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';

const booleanFieldJson = (value: boolean) => ({
  jsonValue: booleanField(value),
});

export const createImageGalleryProps = (
  overrides: Partial<ImageGalleryProps> = {}
): ImageGalleryProps => ({
  rendering: createMockRendering('ImageGallery'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('Inside the laundry process'),
        enableThumbnails: booleanFieldJson(true),
        loopSlides: booleanFieldJson(true),
        galleryImages: {
          targetItems: [
            {
              image: imageFieldJson({
                src: 'https://www.brighthorizons.com/-/media/bh-new/baw-blog/widen-180828-b2b-9631-working-dads.ashx?as=1&h=533&w=800&la=en&hash=278D93823D79ABA2EF6DCE8E85BA451B',
                alt: 'Working dads',
                width: 800,
                height: 533,
              }),
              caption: textFieldJson('Supporting working parents.'),
            },
            {
              image: imageFieldJson({
                src: 'https://www.brighthorizons.com/-/media/corporate/module-content/special-cta-hero-with-half-image/1-1_home_hero_b2c_1200x675.ashx?as=1?mw=800',
                alt: 'Bright Horizons Home Hero',
                width: 800,
                height: 450,
              }),
              caption: textFieldJson('Early education and preschool.'),
            },
            {
              image: imageFieldJson({
                src: 'https://www.brighthorizons.com/-/media/corporate/module-content/fixed-nav-lazy-feature-scroll/1-3_home-eep_180803-b2c-5833_600x.ashx?as=1',
                alt: 'Employee Education Program',
                width: 600,
                height: 400,
              }),
              caption: textFieldJson('Employee education programs.'),
            },
            {
              image: imageFieldJson({
                src: 'https://www.brighthorizons.com/-/media/corporate/module-content/fixed-nav-lazy-feature-scroll/1-5_home-edassist_istock-1187582509_600x.ashx?as=1',
                alt: 'EdAssist Solutions',
                width: 600,
                height: 400,
              }),
              caption: textFieldJson('Workforce education solutions.'),
            },
            {
              image: imageFieldJson({
                src: 'https://www.brighthorizons.com/-/media/corporate/module-content/fixed-nav-lazy-feature-scroll/solution-2.ashx?as=1',
                alt: 'Bright Horizons Solutions',
                width: 600,
                height: 400,
              }),
              caption: textFieldJson('Care solutions for every stage.'),
            },
          ],
        },
      },
    },
  },
  ...overrides,
});

export const createImageGalleryMock = createImageGalleryProps;
