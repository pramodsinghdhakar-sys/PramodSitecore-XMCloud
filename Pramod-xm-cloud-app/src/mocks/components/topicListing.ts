// @ts-nocheck
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { linkFieldJson, textFieldJson } from '@/mocks/fields';

const createTopic = (name: string) => ({
  link: linkFieldJson({ href: '#', text: name }),
});

export const createTopicListingProps = () => ({
  rendering: createMockRendering('TopicListing'),
  params: createMockParams({ backgroundTheme: 'shooting-star' }),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('Discover topics curated for XM Cloud teams'),
        children: {
          results: [
            createTopic('Content operations'),
            createTopic('Design systems'),
            createTopic('Analytics'),
            createTopic('Governance'),
            createTopic('Localization'),
          ],
        },
      },
    },
  },
});


export const createTopicListingMock = createTopicListingProps;
