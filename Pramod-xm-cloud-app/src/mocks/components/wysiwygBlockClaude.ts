// @ts-nocheck
import type { WysiwygBlockProps } from '@/components_claude/WysiwygBlock/wysiwyg-block.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { richTextFieldJson, textFieldJson } from '@/mocks/fields';

export const createWysiwygBlockClaudeProps = (
  overrides: Partial<WysiwygBlockProps> = {}
): WysiwygBlockProps => ({
  rendering: createMockRendering('WysiwygBlock'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        content: richTextFieldJson(`
          <h2>Professional Workwear Solutions</h2>
          <p>Our rental service keeps your team equipped with hygienically prepared garments, delivered on schedule. We handle the entire lifecycle—from initial outfitting to laundering, repairs, and replacements—so you can focus on your business.</p>
          <h3>Why Choose Our Service?</h3>
          <ul>
            <li>Industry-compliant cleaning and maintenance</li>
            <li>Flexible rental terms tailored to your needs</li>
            <li>Dedicated account management and support</li>
            <li>Sustainability-focused operations</li>
          </ul>
          <p>Whether you need protective gear for construction sites, uniforms for hospitality teams, or cleanroom apparel for pharmaceutical facilities, we deliver consistent quality and service excellence.</p>
          <p>Learn more about our <a href="/en/workwear/sectors">industry-specific solutions</a> or <a href="/en/contact">contact our team</a> to discuss your requirements.</p>
        `),
        anchorId: textFieldJson('service-overview'),
      },
    },
  },
  ...overrides,
});

export const createWysiwygBlockClaudeMock = createWysiwygBlockClaudeProps;
