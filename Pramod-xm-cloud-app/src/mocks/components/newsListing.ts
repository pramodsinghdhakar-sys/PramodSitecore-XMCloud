// @ts-nocheck
import type { NewsListingProps } from '@/components/NewsListing/NewsListing.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import {
  imageField,
  linkField,
  textField,
  textFieldJson,
} from '@/mocks/fields';

const createNewsItem = ({
  id,
  title,
  description,
  href,
  text,
  date,
  tags,
  image,
}: {
  id: string;
  title: string;
  description: string;
  href: string;
  text?: string;
  date: string;
  tags?: string[];
  image?: Parameters<typeof imageField>[0];
}) => ({
  id,
  fields: {
    title: textField(title),
    description: textField(description),
    link: linkField({
      href,
      text: text ?? 'Learn more',
      linktype: 'internal',
      target: '_self',
    }),
    publishDate: textField(date),
    tags: (tags ?? []).map((label) => textField(label)),
    image: imageField(image),
  },
});

export const createNewsListingMock = (
  overrides: Partial<NewsListingProps> = {}
): NewsListingProps => ({
  rendering: createMockRendering('NewsListing'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('News und Events'),
        newsItems: {
          jsonValue: [
            createNewsItem({
              id: 'news-1',
              title: 'CWS takes over Buchholz Textilreinigung',
              description:
                'Sustainability strategy consolidated, enhanced position in growth market',
              href: 'https://www.cws.com/en/press/cws-takes-over-buchholz-textilreinigung-2020-10-02',
              date: '2020-10-05T00:00:00Z',
              tags: ['Partnerships'],
            }),
          ],
        },
      },
    },
  },
  ...overrides,
});
