// @ts-nocheck
import type { HeroProps } from '@/components/hero/hero.props';
import { ColorScheme } from '@/enumerations/CtaBannerColorScheme.enum';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageField, linkField, textField } from '@/mocks/fields';

export const createHeroFields = () => ({
  titleRequired: textField('Shaping the future of content'),
  descriptionOptional: textField(
    'Build rich digital experiences with Sitecore XM Cloud and the Content SDK.'
  ),
  linkOptional: linkField({ text: 'Discover more', href: '#' }),
  heroVideoOptional1: linkField({
    href: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    text: 'Watch video',
  }),
  heroImageOptional1: imageField({
    src: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?w=800&q=80',
    alt: 'Team collaborating in modern office',
  }),
  heroVideoOptional2: linkField({
    href: 'https://www.youtube.com/watch?v=6_b7RDuLwcI',
    text: 'Watch video 2',
  }),
  heroImageOptional2: imageField({
    src: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=80',
    alt: 'Laptop with analytics dashboard',
  }),
  heroVideoOptional3: linkField({
    href: 'https://www.youtube.com/watch?v=DLzxrzFCyOs',
    text: 'Watch video 3',
  }),
  heroImageOptional3: imageField({
    src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
    alt: 'Developer pair programming session',
  }),
  heroVideoOptional4: linkField({
    href: 'https://www.youtube.com/watch?v=FI6G3v5b0U0',
    text: 'Watch video 4',
  }),
  heroImageOptional4: imageField({
    src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80',
    alt: 'Creative workspace with sticky notes',
  }),
});

export const createHeroProps = (overrides: Partial<HeroProps> = {}): HeroProps => ({
  rendering: createMockRendering('Hero'),
  params: createMockParams({ colorScheme: ColorScheme.LIGHT }),
  fields: createHeroFields(),
  ...overrides,
});


export const createHeroMock = createHeroProps;
