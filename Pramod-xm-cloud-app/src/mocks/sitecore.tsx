// @ts-nocheck
import type { ReactNode } from 'react';
import {
  LayoutServicePageState,
  SitecoreProvider,
  type ComponentRendering,
  type ComponentParams,
  type Page,
} from '@sitecore-content-sdk/nextjs';
import type { ComponentMap } from '@sitecore-content-sdk/nextjs';

type RenderingOverrides = Partial<ComponentRendering>;

export const createMockRendering = (
  componentName: string,
  overrides: RenderingOverrides = {}
): ComponentRendering => ({
  componentName,
  dataSource: '/sitecore/content/brighthorizons/mock-datasource',
  uid: `mock-${componentName.toLowerCase()}`,
  placeholders: {},
  fields: {},
  params: {},
  ...overrides,
});

export const createMockParams = (params: ComponentParams = {}): ComponentParams => params;

export const createMockPage = (overrides: Partial<Page> = {}): Page => ({
  layout: {
    sitecore: {
      context: {
        language: 'en',
        site: { name: 'brighthorizons-mock-site' },
        pageState: LayoutServicePageState.Normal,
        pageEditing: false,
      },
      route: null,
    },
  },
  siteName: 'brighthorizons-mock-site',
  locale: 'en',
  mode: {
    name: LayoutServicePageState.Normal,
    designLibrary: {
      isVariantGeneration: false,
    },
    isNormal: true,
    isPreview: false,
    isEditing: false,
    isDesignLibrary: false,
  },
  ...overrides,
});

export const createEditingMockPage = (): Page =>
  createMockPage({
    mode: {
      name: LayoutServicePageState.Edit,
      designLibrary: { isVariantGeneration: false },
      isNormal: false,
      isPreview: false,
      isEditing: true,
      isDesignLibrary: false,
    },
    layout: {
      sitecore: {
        context: {
          language: 'en',
          site: { name: 'brighthorizons-mock-site' },
          pageEditing: true,
          pageState: LayoutServicePageState.Edit,
        },
        route: null,
      },
    },
  });

export const createMockApi = () => ({
  edge: {
    contextId: 'mock-context-id',
    edgeUrl: 'https://edge.sitecorecloud.io',
  },
});

export const createMockComponentMap = (
  entries: Array<[string, React.ComponentType<any>]> = []
): ComponentMap => new Map(entries);

export const MockSitecoreProvider = ({
  children,
  page = createMockPage(),
  componentMap = createMockComponentMap(),
}: {
  children: ReactNode;
  page?: Page;
  componentMap?: ComponentMap;
}) => {
  return (
    <SitecoreProvider api={createMockApi()} page={page} componentMap={componentMap}>
      {children}
    </SitecoreProvider>
  );
};
