// @ts-nocheck
import type { ArticleListingProps } from '@/components/article-listing/ArticleListing';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageField, linkField, textField } from '@/mocks/fields';

const createAuthor = (first: string, last: string, imageSrc: string) => ({
  fields: {
    personFirstName: textField(first),
    personLastName: textField(last),
    personProfileImage: imageField({ src: imageSrc, alt: `${first} ${last}` }),
  },
});

const createArticle = (
  title: string,
  summary: string,
  imageSrc: string,
  author: ReturnType<typeof createAuthor>,
  readTime = '4 minute read'
) => ({
  url: '#',
  fields: {
    pageTitle: textField(title),
    pageSummary: textField(summary),
    pageThumbnail: imageField({ src: imageSrc, alt: title }),
    pageReadTime: textField(readTime),
    taxAuthor: author,
  },
});

export const createArticleListingProps = (
  overrides: Partial<ArticleListingProps> = {}
): ArticleListingProps => ({
  rendering: createMockRendering('ArticleListing'),
  params: createMockParams(),
  fields: {
    titleOptional: textField('Latest research'),
    descriptionOptional: textField(
      'Framework-agnostic strategies for delivering Sitecore-powered experiences.'
    ),
    linkOptional: linkField({ text: 'Browse knowledge hub', href: '#' }),
    featuredContent: [
      createArticle(
        'Composing a component-driven design system',
        'Establish guardrails for editors while keeping developers unblocked.',
        'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80',
        createAuthor('Amelia', 'Jensen', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80')
      ),
      createArticle(
        'Personalization signals for product education',
        'Map behavioural signals to component variants and reduce content bloat.',
        'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
        createAuthor('Mateo', 'Rios', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&q=80')
      ),
      createArticle(
        'Staging experiments with Edge preview',
        'Use the XM Cloud editing workflow to pre-validate audiences before launch.',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
        createAuthor('Priya', 'Shah', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=80'),
        '5 minute read'
      ),
    ],
  },
  ...overrides,
});


export const createArticleListingMock = createArticleListingProps;
