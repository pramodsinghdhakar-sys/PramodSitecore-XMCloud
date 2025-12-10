// @ts-nocheck
import type { VideoPlayerComponentProps } from '@/components_claude/VideoPlayerComponent/VideoPlayerComponent.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { booleanField, imageFieldJson, linkFieldJson, textFieldJson } from '@/mocks/fields';

export const createVideoPlayerComponentClaudeProps = (
  overrides: Partial<VideoPlayerComponentProps> = {}
): VideoPlayerComponentProps => ({
  rendering: createMockRendering('VideoPlayerComponent'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        videoTitle: textFieldJson('How our workwear service operates'),
        videoUrl: linkFieldJson({
          href: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
          text: 'Watch video',
          linktype: 'external',
        }),
        posterImage: imageFieldJson({
          src: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80',
          width: 1920,
          height: 1080,
          alt: 'Workwear service team in action',
        }),
        caption: textFieldJson('Discover the full service loop in under two minutes.'),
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

export const createVideoPlayerComponentClaudeMock = createVideoPlayerComponentClaudeProps;
