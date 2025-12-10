// @ts-nocheck
import type { WysiwygBlockProps } from '@/components/WysiwygBlock/WysiwygBlock.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { richTextFieldJson, textFieldJson } from '@/mocks/fields';

export const createWysiwygBlockMock = (
  overrides: Partial<WysiwygBlockProps> = {}
): WysiwygBlockProps => ({
  rendering: createMockRendering('WysiwygBlock'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        content: richTextFieldJson(
          [
            '<h2>Why our managed service matters</h2>',
            '<p>Our rental service keeps your team equipped with hygienically prepared garments, delivered on schedule and tailored to each role. We manage the entire lifecycle so your teams can stay focused on caring for residents.</p>',
            '<p>With decades of experience in healthcare and hospitality, we understand the nuances of infection control, fabric durability and comfort. Every garment is tagged for traceability and runs through our certified wash processes.</p>',
            '<h3>What to expect</h3>',
            '<ul>',
            '<li>Onboarding workshop to map your locations and garment sizes.</li>',
            '<li>Regular quality audits with transparent reporting.</li>',
            '<li>Dedicated service team and rapid garment exchange when needed.</li>',
            '</ul>',
            '<p><a href="/contact">Talk to our specialists</a> to arrange a site assessment.</p>',
          ].join('')
        ),
        anchorId: textFieldJson('service-overview'),
      },
    },
  },
  ...overrides,
});
