// @ts-nocheck
import type { CardProps } from '@/components/card/Card.dev';
import { IconName } from '@/enumerations/Icon.enum';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageField, linkField, richTextField, textField } from '@/mocks/fields';

export const createCardProps = (overrides: Partial<CardProps> = {}): CardProps => ({
  rendering: createMockRendering('Card'),
  params: createMockParams(),
  heading: textField('Optimize customer journeys'),
  description: richTextField(
    '<p>Model omni-channel content once and publish everywhere. Reuse proven blocks to ship updates faster.</p>'
  ),
  image: imageField({
    src: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1024&q=80',
    alt: 'Team collaborating in modern workspace',
  }),
  link: linkField({ href: '#', text: 'Deep dive' }),
  icon: IconName.INTERNAL,
  ...overrides,
});

export const createCardMock = createCardProps;
