// @ts-nocheck
import type { BreadcrumbNavigationProps } from '@components_codex/BreadcrumbNavigation/breadcrumb-navigation.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { linkFieldJson, textFieldJson } from '@/mocks/fields';

export const createBreadcrumbNavigationProps = (
  overrides: Partial<BreadcrumbNavigationProps> = {}
): BreadcrumbNavigationProps => ({
  rendering: createMockRendering('BreadcrumbNavigation'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        breadcrumbItems: {
          targetItems: [
            {
              label: textFieldJson('Home'),
              destination: linkFieldJson({
                href: '/en',
                text: 'Home',
              }),
              isCurrentPage: {
                jsonValue: {
                  value: false,
                },
              },
            },
            {
              label: textFieldJson('Workwear'),
              destination: linkFieldJson({
                href: '/en/workwear',
                text: 'Workwear',
              }),
              isCurrentPage: {
                jsonValue: {
                  value: false,
                },
              },
            },
            {
              label: textFieldJson('Products'),
              destination: linkFieldJson({
                href: '/en/workwear/products',
                text: 'Products',
              }),
              isCurrentPage: {
                jsonValue: {
                  value: true,
                },
              },
            },
          ],
        },
      },
    },
  },
  ...overrides,
});

export const createBreadcrumbNavigationMock = createBreadcrumbNavigationProps;
