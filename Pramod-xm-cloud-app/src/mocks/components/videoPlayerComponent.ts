// @ts-nocheck
import type { VideoPlayerComponentProps } from '@/components/VideoPlayer/VideoPlayer.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { booleanField, imageField, linkField, textField } from '@/mocks/fields';

const YOUTUBE_VIDEO_URL = 'https://www.youtube.com/watch?v=l_PnH2TC-O8';
const YOUTUBE_POSTER_SRC = 'https://img.youtube.com/vi/l_PnH2TC-O8/maxresdefault.jpg';

export const createVideoPlayerComponentMock = (
  overrides: Partial<VideoPlayerComponentProps> = {},
): VideoPlayerComponentProps => ({
  rendering: createMockRendering('VideoPlayerComponent'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        videoTitle: {
          jsonValue: textField('BrightHorizons | Service & logistics in action'),
        },
        videoUrl: {
          jsonValue: linkField({
            href: YOUTUBE_VIDEO_URL,
            text: 'Watch on YouTube',
            linktype: 'external',
            target: '_blank',
          }),
        },
        posterImage: {
          jsonValue: imageField({
            src: YOUTUBE_POSTER_SRC,
            alt: 'BrightHorizons specialist preparing freshly laundered garments',
            width: 1920,
            height: 1080,
          }),
        },
        caption: {
          jsonValue: textField(
            'Follow a full BrightHorizons service cycle — collection, laundering, quality checks, and delivery back to the teams who need it most.',
          ),
        },
        autoplay: {
          jsonValue: booleanField(false),
        },
        openInModal: {
          jsonValue: booleanField(false),
        },
      },
    },
  },
  ...overrides,
});
