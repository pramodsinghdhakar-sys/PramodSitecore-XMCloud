// @ts-nocheck
import { Meta, StoryObj } from '@storybook/react';

import { Default as AccordionItem } from './AccordionItem';
import { createAccordionItemProps } from '@/mocks/components';

const meta: Meta<typeof AccordionItem> = {
  title: 'Components/AccordionItem',
  component: AccordionItem,
  parameters: {
    layout: 'centered',
  },
};

export default meta;

type Story = StoryObj<typeof AccordionItem>;

export const Default: Story = {
  args: createAccordionItemProps(),
};

export const WithoutSupportLink: Story = {
  args: (() => {
    const props = createAccordionItemProps();

    if (props.fields?.data?.datasource) {
      props.fields.data.datasource.supportLink = undefined;
    }

    return props;
  })(),
};
