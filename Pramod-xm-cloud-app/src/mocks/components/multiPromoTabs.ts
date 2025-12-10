// @ts-nocheck
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, textFieldJson } from '@/mocks/fields';

const createTab = (title: string, imageA: string, imageB: string, linkTextA: string, linkTextB: string) => ({
  title: textFieldJson(title),
  image1: imageFieldJson({ src: imageA, alt: `${title} primary visual` }),
  link1: linkFieldJson({ href: '#', text: linkTextA }),
  image2: imageFieldJson({ src: imageB, alt: `${title} secondary visual` }),
  link2: linkFieldJson({ href: '#', text: linkTextB }),
});

export const createMultiPromoTabsProps = () => ({
  rendering: createMockRendering('MultiPromoTabs'),
  params: createMockParams({}),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('Composable solution blueprints'),
        droplistLabel: textFieldJson('Choose a blueprint'),
        children: {
          results: [
            createTab(
              'Experience accelerator',
              'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80',
              'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',
              'View template',
              'Audit components'
            ),
            createTab(
              'Enter new markets',
              'https://images.unsplash.com/photo-1474631245212-32dc3c8310c6?w=800&q=80',
              'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=800&q=80',
              'Download checklist',
              'Launch localization'
            ),
            createTab(
              'Replatform CX',
              'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
              'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=800&q=80',
              'Review architecture',
              'Plan migration'
            ),
          ],
        },
      },
    },
  },
});

export const createMultiPromoTabsMock = createMultiPromoTabsProps;
