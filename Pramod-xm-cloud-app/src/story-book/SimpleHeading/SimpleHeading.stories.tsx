// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react';

import SimpleHeading from './SimpleHeading';
import { createSimpleHeadingProps } from '@/mocks/components/simpleHeading';
import { textFieldJson } from '@/mocks/fields';

const meta: Meta<typeof SimpleHeading> = {
  title: 'Components/Simple Heading',
  component: SimpleHeading,
  parameters: {
    layout: 'padded',
  },
};

export default meta;

type Story = StoryObj<typeof SimpleHeading>;

export const Default: Story = {
  args: createSimpleHeadingProps(),
};

export const H2Level: Story = {
  args: createSimpleHeadingProps({
    fields: {
      data: {
        datasource: {
          headingText: textFieldJson('Our service promise'),
          headingLevel: textFieldJson('H2'),
        },
      },
    },
  }),
};

export const H3Level: Story = {
  args: createSimpleHeadingProps({
    fields: {
      data: {
        datasource: {
          headingText: textFieldJson('Early Education & Preschool Thats More than Daycare'),
          headingLevel: textFieldJson('H3'),
        },
      },
    },
  }),
};

export const H4Level: Story = {
  args: createSimpleHeadingProps({
    fields: {
      data: {
        datasource: {
          headingText: textFieldJson('Key features and benefits'),
          headingLevel: textFieldJson('H4'),
        },
      },
    },
  }),
};

export const LongHeading: Story = {
  args: createSimpleHeadingProps({
    fields: {
      data: {
        datasource: {
          headingText: textFieldJson(
            'Bright Horizons Family Solutions are behind the world’s most successful brands – employers who know that great performances start when employees are supported through all life stages. Learn about the benefits trusted by employers on best workplace lists around the world.'
          ),
          headingLevel: textFieldJson('H2'),
        },
      },
    },
  }),
};
