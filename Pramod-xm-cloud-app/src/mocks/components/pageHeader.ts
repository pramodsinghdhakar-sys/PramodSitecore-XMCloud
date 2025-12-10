// @ts-nocheck
import { createMockRendering, createMockParams } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, textFieldJson } from '@/mocks/fields';

const createLogo = (alt: string, src: string) => ({
  image: imageFieldJson({ src, alt }),
});

export const createPageHeaderProps = () => ({
  rendering: createMockRendering('PageHeader'),
  params: createMockParams({ colorScheme: 'default', darkPlayIcon: '1' }),
  fields: {
    data: {
      datasource: {
        imageRequired: imageFieldJson({
          src: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1600&q=80',
          alt: 'Team working together',
        }),
        videoOptional: linkFieldJson({
          href: 'https://www.youtube.com/watch?v=ysz5S6PUM-U',
          text: 'Play overview',
        }),
        logoText: textFieldJson('Adopted by operations teams in every industry'),
        children: {
          results: [
            createLogo('Acme', 'https://dummyimage.com/120x48/ffffff/000000&text=Acme'),
            createLogo('Orbit', 'https://dummyimage.com/120x48/ffffff/000000&text=Orbit'),
            createLogo('Pulse', 'https://dummyimage.com/120x48/ffffff/000000&text=Pulse'),
          ],
        },
      },
      externalFields: {
        pageHeaderTitle: textFieldJson('Shape evolving customer journeys'),
        pageSubtitle: textFieldJson(
          '<p>XM Cloud accelerates omnichannel delivery with a composable design system, resilient content workflows, and first-class analytics.</p>'
        ),
      },
    },
  },
});


export const createPageHeaderMock = createPageHeaderProps;
