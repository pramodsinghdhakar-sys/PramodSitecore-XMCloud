// @ts-nocheck
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { linkField, textFieldJson } from '@/mocks/fields';

export const createBreadcrumbsProps = () => ({
  rendering: createMockRendering('Breadcrumbs'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        ancestors: [
          {
            name: 'home',
            title: textFieldJson('Home'),
            navigationTitle: textFieldJson('Home'),
            url: linkField({ href: '/' }).value,
          },
          {
            name: 'insights',
            title: textFieldJson('Insights'),
            navigationTitle: textFieldJson('Insights'),
            url: linkField({ href: '/insights', text: 'Insights' }).value,
          },
        ],
        name: 'Composable content strategy',
      },
    },
  },
});


export const createBreadcrumbsMock = createBreadcrumbsProps;
