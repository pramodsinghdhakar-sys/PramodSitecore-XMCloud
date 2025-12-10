// @ts-nocheck
import type { Meta, StoryObj } from '@storybook/react';

import TextHighlight from './TextHighlight';
import { createTextHighlightComponentProps } from '@/mocks/components';

const meta: Meta<typeof TextHighlight> = {
  title: 'Components/Text Highlight',
  component: TextHighlight,
  parameters: {
    layout: 'fullscreen',
  },
  args: createTextHighlightComponentProps(),
};

export default meta;

type Story = StoryObj<typeof TextHighlight>;

export const Default: Story = {};

export const WithoutEyebrow: Story = {
  args: createTextHighlightComponentProps({
    eyebrowLabel: undefined,
  }),
};

export const GreyTheme: Story = {
  args: createTextHighlightComponentProps({
    title: 'Excellence in every stitch',
    content:
      '<p>We believe in <strong>quality without compromise</strong>. Every garment undergoes rigorous testing to meet the highest industry standards.</p><p>Our commitment to excellence ensures your team is protected, comfortable, and professional in any environment.</p>',
    eyebrowLabel: 'Quality assurance',
    theme: 'grey',
  }),
};

export const RedTheme: Story = {
  args: createTextHighlightComponentProps({
    title: 'Safety is our priority',
    content:
      '<p>When it comes to workplace safety, we never compromise. Our <strong>certified protective equipment</strong> meets or exceeds all regulatory requirements.</p><p>Trust us to keep your workforce safe, secure, and compliant across all operational scenarios.</p>',
    eyebrowLabel: 'Safety first',
    theme: 'red',
  }),
};

export const WhiteBackground: Story = {
  args: createTextHighlightComponentProps({
    title: 'Trusted by industry leaders worldwide',
    content:
      '<p>For over 50 years, we have been the preferred partner for businesses seeking reliable, professional workwear solutions. Our global reach and local expertise ensure consistent quality and service excellence.</p><p>Join thousands of satisfied clients who trust us to outfit their teams with pride and professionalism.</p>',
    eyebrowLabel: 'Our heritage',
    theme: undefined,
  }),
};

export const WithRichContent: Story = {
  args: createTextHighlightComponentProps({
    title: 'Comprehensive workwear solutions',
    content:
      '<p>We provide complete workwear solutions tailored to your industry needs:</p><ul><li>Custom design and branding services</li><li>Flexible rental and purchase options</li><li>Professional maintenance and repair</li><li>Sustainable end-of-life recycling</li></ul><p>Partner with us for a seamless, <strong>end-to-end workwear experience</strong> that prioritizes quality, sustainability, and your team\'s comfort.</p>',
    eyebrowLabel: 'What we offer',
  }),
};

export const ShortContent: Story = {
  args: createTextHighlightComponentProps({
    title: 'Innovation meets tradition',
    content: '<p>Modern technology combined with time-tested craftsmanship.</p>',
    eyebrowLabel: 'Our approach',
    theme: 'grey',
  }),
};
