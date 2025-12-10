// @ts-nocheck
import type {
  LinkAnimatedComponentProps,
  HighlightStepItemFields,
} from '@/components/LinkAnimatedComponent/LinkAnimatedComponent.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import {
  textFieldJson,
  richTextFieldJson,
  imageFieldJson,
  linkFieldJson,
} from '@/mocks/fields';

export const createHighlightStepItem = (
  overrides: Partial<HighlightStepItemFields> = {}
): HighlightStepItemFields => ({
  stepTitle: textFieldJson('User badges in'),
  tooltipCopy: richTextFieldJson(
    '<p>Employee scans their badge to authenticate and access the system.</p>'
  ),
  hotspotPosition: textFieldJson('top-30 left-40'),
  icon: imageFieldJson({
    src: 'https://images.unsplash.com/photo-1553481187-be93c21490a9?w=200&auto=format&fit=crop&q=80',
    width: 200,
    height: 200,
    alt: 'Badge scan icon',
  }),
  link: linkFieldJson({
    href: '#',
    text: '',
  }),
  ...overrides,
});

export const createLinkAnimatedComponentProps = (
  overrides: Partial<LinkAnimatedComponentProps> = {}
): LinkAnimatedComponentProps => ({
  rendering: createMockRendering('LinkAnimatedComponent'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        eyebrow: textFieldJson('Smart lockers'),
        headline: textFieldJson('Digital locker solutions for modern workplaces'),
        description: richTextFieldJson(
          '<p>Automate garment pick-up, returns, and reporting with RFID-enabled lockers.</p><ul><li>24/7 automated service</li><li>Real-time inventory tracking</li><li>Seamless integration with existing systems</li></ul>'
        ),
        backgroundImage: imageFieldJson({
          src: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1920&auto=format&fit=crop&q=80',
          width: 1920,
          height: 1080,
          alt: 'Smart locker system with digital interface',
        }),
        animationSteps: {
          targetItems: [
            createHighlightStepItem({
              stepTitle: textFieldJson('User badges in'),
              tooltipCopy: richTextFieldJson(
                '<p>Employee scans their badge to authenticate and access the system.</p>'
              ),
              hotspotPosition: textFieldJson('top-30 left-40'),
            }),
            createHighlightStepItem({
              stepTitle: textFieldJson('Garment dispensed'),
              tooltipCopy: richTextFieldJson(
                '<p>The system automatically dispenses the requested clean garment.</p>'
              ),
              hotspotPosition: textFieldJson('top-50 left-55'),
            }),
            createHighlightStepItem({
              stepTitle: textFieldJson('Locker dirty garments'),
              tooltipCopy: richTextFieldJson(
                '<p>Used garments are placed in designated return compartments for cleaning.</p>'
              ),
              hotspotPosition: textFieldJson('top-65 left-35'),
            }),
            createHighlightStepItem({
              stepTitle: textFieldJson('Usage analytics'),
              tooltipCopy: richTextFieldJson(
                '<p>Real-time data tracking provides insights into usage patterns and inventory levels.</p>'
              ),
              hotspotPosition: textFieldJson('top-20 left-75'),
            }),
            createHighlightStepItem({
              stepTitle: textFieldJson('Smartcheck'),
              tooltipCopy: richTextFieldJson(
                '<p>Automated quality control ensures all garments meet safety and cleanliness standards.</p>'
              ),
              hotspotPosition: textFieldJson('top-45 left-20'),
            }),
          ],
        },
        ctaLink: linkFieldJson({
          href: '/en/workwear/additional-solutions/smartlockers',
          text: 'Learn more',
        }),
        ctaText: textFieldJson('Learn more'),
      },
    },
  },
  ...overrides,
});

export const createLinkAnimatedComponentMock = createLinkAnimatedComponentProps;
