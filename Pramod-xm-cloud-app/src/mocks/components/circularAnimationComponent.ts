// @ts-nocheck
import type {
  CircularAnimationComponentProps,
  CycleStepItem,
} from '@/components/CircularAnimationComponent/CircularAnimationComponent.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import {
  booleanFieldJson,
  imageFieldJson,
  linkFieldJson,
  numberFieldJson,
  richTextFieldJson,
  textFieldJson,
} from '@/mocks/fields';

interface CreateCircularAnimationComponentPropsOptions {
  stepsCount?: number;
}

const createStepItem = (index: number): CycleStepItem => ({
  id: `step-${index}`,
  stepTitle: textFieldJson(getStepTitle(index)),
  description: richTextFieldJson(getStepDescription(index)),
  icon: imageFieldJson({
    src: getStepIcon(index),
    width: 120,
    height: 120,
    alt: `${getStepTitle(index)} icon`,
  }),
  durationLabel: textFieldJson(`Step ${index + 1}`),
  link: linkFieldJson({
    href: `/services/step-${index + 1}`,
    text: 'Learn more',
  }),
});

const getSafeIndex = (length: number, index: number): number => {
  if (length <= 0) return 0;
  const normalized = index % length;
  return normalized >= 0 ? normalized : normalized + length;
};

const getStepTitle = (index: number): string => {
  const titles = ['Delivery', 'Washing', 'Checking', 'Repair'];
  const safeIndex = getSafeIndex(titles.length, index);
  return titles[safeIndex] ?? `Step ${index + 1}`;
};

const getStepDescription = (index: number): string => {
  const descriptions = [
    'We regularly collect your work clothes and prepare them in our laundries.',
    'Before cleaning, we sort the garments according to the respective washing requirements to ensure a suitable washing process.',
    'We carry out regular quality controls and check your workwear for any damage. This may also include laboratory tests.',
    'If necessary, we repair the garments properly in our sewing shop or replace them if required.',
  ];
  const safeIndex = getSafeIndex(descriptions.length, index);
  return descriptions[safeIndex] ?? 'Detailed step description.';
};

const getStepIcon = (index: number): string => {
  const icons = [
    '/assets/circular-animation/delivery-icon.svg',
    '/assets/circular-animation/washing-icon.svg',
    '/assets/circular-animation/checking-icon.svg',
    '/assets/circular-animation/repair-icon.svg',
  ];
  const safeIndex = getSafeIndex(icons.length, index);
  return icons[safeIndex] ?? '/assets/circular-animation/delivery-icon.svg';
};

// Arrow icon for the circular markers
export const getArrowIcon = (): string => {
  return '/assets/circular-animation/arrow-curved.svg';
};

export const createCircularAnimationComponentProps = (
  overrides: Partial<CircularAnimationComponentProps> &
    CreateCircularAnimationComponentPropsOptions = {},
): CircularAnimationComponentProps => {
  const { stepsCount = 4, ...propsOverrides } = overrides;

  const steps = Array.from({ length: stepsCount }, (_, index) => createStepItem(index));

  return {
    rendering: createMockRendering('CircularAnimationComponent'),
    params: createMockParams(),
    fields: {
      data: {
        datasource: {
          title: textFieldJson('Circular Services'),
          introCopy: richTextFieldJson(
            '<p>Our comprehensive textile service ensures your workwear stays in perfect condition throughout its lifecycle.</p>',
          ),
          centerStatement: textFieldJson(''),
          steps: {
            targetItems: steps,
          },
          autoRotate: booleanFieldJson(true),
          rotationInterval: numberFieldJson(5000),
        },
      },
    },
    ...propsOverrides,
  };
};
export const createCircularAnimationComponentMock = createCircularAnimationComponentProps;
