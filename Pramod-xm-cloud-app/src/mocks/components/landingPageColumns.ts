// @ts-nocheck
import type { LandingPageColumnsProps } from '@/components/LandingPageColumns/LandingPageColumns.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, richTextFieldJson, textFieldJson } from '@/mocks/fields';

interface CreateLandingPageColumnsPropsOptions {
  columnsCount?: number;
  includeDescription?: boolean;
  includeCtas?: boolean;
}

const COLUMN_LIBRARY = [
  {
    id: 'col-1',
    icon: imageFieldJson({
      src: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=80&h=80&fit=crop',
      width: 80,
      height: 80,
      alt: 'Quality assurance icon',
    }),
    title: textFieldJson('Quality Assurance'),
    bodyCopy: richTextFieldJson(
      '<p>Every garment undergoes rigorous checks to ensure it meets the highest standards before reaching your team.</p>'
    ),
    ctaText: textFieldJson('Learn more'),
    ctaLink: linkFieldJson({
      href: '/quality-assurance',
      text: 'Learn more',
    }),
  },
  {
    id: 'col-2',
    icon: imageFieldJson({
      src: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=80&h=80&fit=crop',
      width: 80,
      height: 80,
      alt: 'Sustainability icon',
    }),
    title: textFieldJson('Sustainability'),
    bodyCopy: richTextFieldJson(
      '<p>We prioritise eco-friendly processes across our service cycle, reducing environmental impact at every stage.</p>'
    ),
    ctaText: textFieldJson('Explore initiatives'),
    ctaLink: linkFieldJson({
      href: '/sustainability',
      text: 'Explore initiatives',
    }),
  },
  {
    id: 'col-3',
    icon: imageFieldJson({
      src: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=80&h=80&fit=crop',
      width: 80,
      height: 80,
      alt: 'Regional service icon',
    }),
    title: textFieldJson('Regional Service'),
    bodyCopy: richTextFieldJson(
      '<p>Local teams provide personalised support and fast response times, ensuring smooth operations for your business.</p>'
    ),
    ctaText: textFieldJson('Find your local team'),
    ctaLink: linkFieldJson({
      href: '/regional-service',
      text: 'Find your local team',
    }),
  },
  {
    id: 'col-4',
    icon: imageFieldJson({
      src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=80&h=80&fit=crop',
      width: 80,
      height: 80,
      alt: 'Speed to launch icon',
    }),
    title: textFieldJson('Rapid Launch'),
    bodyCopy: richTextFieldJson(
      '<p>Dedicated onboarding specialists configure delivery schedules so your team stays focused on customers.</p>'
    ),
    ctaText: textFieldJson('See how it works'),
    ctaLink: linkFieldJson({
      href: '/rapid-launch',
      text: 'See how it works',
    }),
  },
];

export const createLandingPageColumnsProps = (
  overrides: Partial<LandingPageColumnsProps> & CreateLandingPageColumnsPropsOptions = {}
): LandingPageColumnsProps => {
  const {
    columnsCount = 3,
    includeDescription = true,
    includeCtas = true,
    fields: overrideFields,
    ...propsOverrides
  } = overrides;

  const selectedColumns = COLUMN_LIBRARY.slice(0, Math.max(1, columnsCount)).map((column) => {
    if (includeCtas) {
      return column;
    }

    const { ctaText, ctaLink, ...rest } = column;
    return rest;
  });

  const baseFields: LandingPageColumnsProps['fields'] = {
    data: {
      datasource: {
        sectionTitle: textFieldJson('What sets our service apart'),
        description: includeDescription
          ? richTextFieldJson(
              '<p>From onboarding to daily service, our team manages every step of your workwear lifecycle.</p>'
            )
          : undefined,
        columns: {
          targetItems: selectedColumns,
        },
      },
    },
  };

  return {
    rendering: createMockRendering('LandingPageColumns'),
    params: createMockParams(),
    fields: {
      ...baseFields,
      ...(overrideFields ?? {}),
      data: {
        ...baseFields.data,
        ...(overrideFields?.data ?? {}),
        datasource: {
          ...baseFields.data?.datasource,
          ...(overrideFields?.data?.datasource ?? {}),
        },
      },
    },
    ...propsOverrides,
  };
};

export const createLandingPageColumnsMock = createLandingPageColumnsProps;
