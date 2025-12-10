// @ts-nocheck
import type { ArticleHeaderProps } from '@/components/article-header/ArticleHeader';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkField, textField, textFieldJson } from '@/mocks/fields';

export const createArticleHeaderProps = (
  overrides: Partial<ArticleHeaderProps> = {}
): ArticleHeaderProps => ({
  rendering: createMockRendering('ArticleHeader'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        imageRequired: imageFieldJson({
          src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1600&q=80',
          alt: 'Developer working on laptop',
        }),
        eyebrowOptional: textFieldJson('Research & insights'),
      },
      externalFields: {
        pageHeaderTitle: textFieldJson('Building resilient content pipelines at scale'),
        pageReadTime: textFieldJson('6 minute read'),
        pageDisplayDate: textFieldJson('2025-09-12T00:00:00Z'),
        pageAuthor: {
          jsonValue: {
            id: 'author-1',
            name: 'Sierra Bates',
            url: '#',
            fields: {
              personProfileImage: {
                value: {
                  src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=256&q=80',
                  alt: 'Portrait of Sierra Bates',
                },
              },
              personFirstName: textField('Sierra'),
              personLastName: textField('Bates'),
              personJobTitle: textField('Editor in chief'),
              personBio: textField(
                'Sierra leads content strategy for Sitecore XM Cloud, helping teams operationalize global publishing.'
              ),
              personLinkedIn: linkField({
                href: 'https://www.linkedin.com',
                text: 'LinkedIn profile',
                target: '_blank',
              }),
            },
          },
        },
      },
    },
  },
  ...overrides,
});


export const createArticleHeaderMock = createArticleHeaderProps;
