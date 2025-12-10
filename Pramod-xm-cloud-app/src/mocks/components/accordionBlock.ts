// @ts-nocheck
import type { AccordionProps } from '@/components/accordion-block/accordion-block.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { linkFieldJson, richTextFieldJson, textFieldJson } from '@/mocks/fields';

export const createAccordionBlockProps = (
  overrides: Partial<AccordionProps> = {}
): AccordionProps => ({
  rendering: createMockRendering('AccordionBlock'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        heading: textFieldJson('Frequently asked questions'),
        description: textFieldJson('Everything you want to know about the article starter.'),
        link: linkFieldJson({ href: '#', text: 'Contact support' }),
        children: {
          results: [
            {
              heading: textFieldJson('How does the content SDK integrate with XM Cloud?'),
              description: richTextFieldJson(
                '<p>The Content SDK authenticates against Experience Edge and surfaces item data to your Next.js components using typed models.</p>'
              ),
            },
            {
              heading: textFieldJson('Can I preview components in isolation?'),
              description: richTextFieldJson(
                '<p>Yes. Each component ships with rich mock data so that Storybook renders parity experiences without requiring a live connection.</p>'
              ),
            },
            {
              heading: textFieldJson('Does this starter support personalization?'),
              description: richTextFieldJson(
                '<p>Personalization hooks are wired through the Sitecore Provider, allowing you to plug in Edge personalization when needed.</p>'
              ),
            },
          ],
        },
      },
    },
  },
  ...overrides,
});


export const createAccordionBlockMock = createAccordionBlockProps;
