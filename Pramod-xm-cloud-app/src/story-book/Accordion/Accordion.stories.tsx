// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react';

import { Default as Accordion } from './Accordion';
import { createAccordionProps } from '@/mocks/components';
import { textFieldJson } from '@/mocks/fields';

const meta: Meta<typeof Accordion> = {
  title: 'Components/Accordion',
  component: Accordion,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof Accordion>;

export const Default: Story = {
  args: createAccordionProps(),
};

export const AllVisible: Story = {
  args: (() => {
    const props = createAccordionProps({
      params: {
        initialVisibleItems: '10',
      },
    });

    if (props.fields?.data?.datasource) {
      props.fields.data.datasource.loadMoreEnabled = textFieldJson('0');
    }

    return props;
  })(),
};
