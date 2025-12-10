// @ts-nocheck
import { linkField } from '@/mocks/fields';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { ButtonVariants } from '@/enumerations/ButtonStyle.enum';

export const createButtonComponentProps = () => ({
  rendering: createMockRendering('ButtonComponent'),
  params: createMockParams(),
  fields: {
    buttonLink: linkField({ href: '#', text: 'Start building' }),
    icon: { value: 'arrow-up-right' },
  },
  variant: ButtonVariants.PRIMARY,
});


export const createButtonComponentMock = createButtonComponentProps;
