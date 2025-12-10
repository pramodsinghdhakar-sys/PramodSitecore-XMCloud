// @ts-nocheck
import { Meta, StoryObj } from '@storybook/react';

import ImageGallery from './ImageGallery';

import { createImageGalleryProps } from '@/mocks/components/imageGallery';

const defaultProps = createImageGalleryProps();
const defaultGalleryItem = defaultProps.fields.data?.datasource?.galleryImages?.targetItems?.[0];

const meta: Meta<typeof ImageGallery> = {
  title: 'Components/Image Gallery',
  component: ImageGallery,
  parameters: {
    layout: 'fullscreen',
  },
  args: defaultProps,
};

export default meta;

type Story = StoryObj<typeof ImageGallery>;

export const Default: Story = {};

export const WithoutThumbnails: Story = {
  args: createImageGalleryProps({
    fields: {
      data: {
        datasource: {
          enableThumbnails: {
            jsonValue: { value: false },
          },
        },
      },
    },
  }),
};

export const NonLooping: Story = {
  args: createImageGalleryProps({
    fields: {
      data: {
        datasource: {
          loopSlides: {
            jsonValue: { value: false },
          },
        },
      },
    },
  }),
};

export const SingleImage: Story = {
  args: createImageGalleryProps({
    fields: {
      data: {
        datasource: {
          galleryImages: {
            targetItems: [
              defaultGalleryItem ?? {
                image: {
                  jsonValue: {
                    value: {
                      src: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600&h=1067&fit=crop&q=80',
                      alt: 'Laundry team at work',
                      width: 1600,
                      height: 1067,
                    },
                  },
                },
              },
            ],
          },
        },
      },
    },
  }),
};
