// @ts-nocheck
import type {
  TextHighlightProps as TextHighlightComponentProps,
  TextHighlightTheme,
} from '../../components/TextHighlight/TextHighlight.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { richTextFieldJson, textFieldJson } from '@/mocks/fields';

const DEFAULT_TITLE = 'Workwear from BrightHorizons';
const DEFAULT_CONTENT =
  '<h3>High-quality education and child care, trusted by parents and organizations around the world, made to fit the way people learn, live, and work today.</h3>' +
  '<div class="field field--name-field-description field--type-text-long field--label-hidden entity_type-paragraph field__item">' +
  '<p><strong>Bright Horizons is a global leader in early education</strong></p>' +
  '<p>Through its website, BrightHorizons.com, the organization provides comprehensive information and resources for families, employers, and educators seeking high-quality childcare solutions, early learning programs, and workforce support offerings. The platform highlights Bright Horizons’ network of accredited childcare centers, its research-based curriculum, and its commitment to nurturing children’s cognitive, social, and emotional development.</p>' +
  '<p><strong>Beyond childcare</strong></p>' +
  '<p>BrightHorizons.com showcases a range of workplace and employee-support services, including back-up care, elder care, college admissions counseling, and workforce education programs designed to help organizations support their employees\' families and enhance productivity. The website also features parent resources, expert articles, enrollment guidance, virtual tours, and tools to help families select the right center.</p>' +
  '<p><strong>For businesses</strong></p>' +
  "<p>The site provides insights into how employer-sponsored childcare and family benefits improve recruitment, retention, and engagement. Overall, BrightHorizons.com serves as a central hub for families looking for exceptional care and education, and for employers seeking meaningful benefits that support their workforce.</p>" +
  '</div>';
const DEFAULT_EYEBROW = '';
const DEFAULT_THEME: TextHighlightTheme = 'yellow';

export const createTextHighlightComponentProps = (
  overrides: Partial<TextHighlightComponentProps> = {}
) => ({
  fields: {
    data: {
      datasource: {
        title: textFieldJson(overrides.title ?? DEFAULT_TITLE),
        content: richTextFieldJson(overrides.content ?? DEFAULT_CONTENT),
        eyebrowLabel: textFieldJson(overrides.eyebrowLabel ?? DEFAULT_EYEBROW),
        theme: textFieldJson(overrides.theme ?? DEFAULT_THEME),
      },
    },
  },
  rendering: createMockRendering('TextHighlight'),
  params: createMockParams(),
});

// Minimal legacy-like shape used by older stories; avoids depending on components_claude
type LegacyTextHighlightProps = {
  rendering: ReturnType<typeof createMockRendering>;
  params: ReturnType<typeof createMockParams>;
  fields: any;
};

export const createTextHighlightMock = (
  overrides: Partial<LegacyTextHighlightProps> = {}
): LegacyTextHighlightProps => ({
  rendering: createMockRendering('TextHighlight'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson(DEFAULT_TITLE),
        content: richTextFieldJson(DEFAULT_CONTENT),
        eyebrowLabel: textFieldJson(DEFAULT_EYEBROW),
        theme: textFieldJson(DEFAULT_THEME),
      },
    },
  },
  ...overrides,
});

export const createTextHighlightProps = createTextHighlightMock;
