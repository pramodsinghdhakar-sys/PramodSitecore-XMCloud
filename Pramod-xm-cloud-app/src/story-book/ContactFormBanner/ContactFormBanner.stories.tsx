// @ts-nocheck
import { Meta, StoryObj } from '@storybook/react';

import { Default as ContactFormBanner } from './ContactFormBanner';
import { createContactFormBannerMock } from '@/mocks/components';
import { textFieldJson, linkFieldJson } from '@/mocks/fields';

const meta: Meta<typeof ContactFormBanner> = {
  title: 'Components/Contact Form Banner',
  component: ContactFormBanner,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;

type Story = StoryObj<typeof ContactFormBanner>;

export const Default: Story = {
  args: createContactFormBannerMock(),
};

export const RedTheme: Story = {
  args: createContactFormBannerMock({
    fields: {
      data: {
        datasource: {
          title: textFieldJson('Ready to optimise your workwear service?'),
          description: textFieldJson(
            'Request a free consultation with one of our specialists today.'
          ),
          primaryCta: linkFieldJson({
            href: '/en/workwear/contact-form',
            text: 'Get in touch',
            linktype: 'internal',
          }),
          phoneNumber: textFieldJson('+49 211 875 398 420'),
          backgroundTheme: textFieldJson('red'),
        },
      },
    },
  }),
};

export const DarkTheme: Story = {
  args: createContactFormBannerMock({
    fields: {
      data: {
        datasource: {
          title: textFieldJson('Need hygiene solutions for your facility?'),
          description: textFieldJson(
            'Our team of experts is ready to help you find the perfect solution.'
          ),
          primaryCta: linkFieldJson({
            href: '/en/hygiene/contact',
            text: 'Request a quote',
            linktype: 'internal',
          }),
          phoneNumber: textFieldJson('+44 20 7123 4567'),
          backgroundTheme: textFieldJson('dark'),
        },
      },
    },
  }),
};

export const WhiteTheme: Story = {
  args: createContactFormBannerMock({
    fields: {
      data: {
        datasource: {
          title: textFieldJson('Looking for healthcare textiles?'),
          description: textFieldJson(
            'Discover our range of high-quality healthcare solutions tailored to your needs.'
          ),
          primaryCta: linkFieldJson({
            href: '/en/healthcare/contact',
            text: 'Learn more',
            linktype: 'internal',
          }),
          phoneNumber: textFieldJson('+1 800 123 4567'),
          backgroundTheme: textFieldJson('white'),
        },
      },
    },
  }),
};

export const WithoutPhoneNumber: Story = {
  args: createContactFormBannerMock({
    fields: {
      data: {
        datasource: {
          title: textFieldJson('Transform your workspace with our solutions'),
          description: textFieldJson(
            'Connect with our team to explore how we can help improve your operations.'
          ),
          primaryCta: linkFieldJson({
            href: '/en/contact',
            text: 'Contact us',
            linktype: 'internal',
          }),
          backgroundTheme: textFieldJson('red'),
        },
      },
    },
  }),
};

export const LongContent: Story = {
  args: createContactFormBannerMock({
    fields: {
      data: {
        datasource: {
          title: textFieldJson(
            'Ready to revolutionise your workwear management and optimise your service?'
          ),
          description: textFieldJson(
            'Request a comprehensive free consultation with one of our experienced specialists today and discover how we can help transform your business operations.'
          ),
          primaryCta: linkFieldJson({
            href: '/en/workwear/contact-form',
            text: 'Schedule consultation',
            linktype: 'internal',
          }),
          phoneNumber: textFieldJson('+49 211 875 398 420'),
          backgroundTheme: textFieldJson('red'),
        },
      },
    },
  }),
};
