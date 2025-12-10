// @ts-nocheck
import type {
  Field,
  ImageField,
  LinkField,
  LinkFieldValue,
  RichTextField,
} from '@sitecore-content-sdk/nextjs';

type Maybe<T> = T | undefined;

export const textField = (value: string): Field<string> => ({
  value,
});

export const textFieldJson = (value: string) => ({
  jsonValue: textField(value),
});

export const richTextField = (value: string): RichTextField => ({
  value,
});

export const richTextFieldJson = (value: string) => ({
  jsonValue: richTextField(value),
});

export const linkField = (value: Maybe<LinkFieldValue> = {}): LinkField => ({
  value: {
    href: '#',
    text: 'Learn more',
    linktype: 'external',
    target: '_blank',
    ...value,
  },
});

export const linkFieldJson = (value?: LinkFieldValue) => ({
  jsonValue: linkField(value),
});

export const imageField = (value: Maybe<ImageField['value']> = {}): ImageField => ({
  value: {
    src: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1200&q=80',
    alt: 'Decorative placeholder image',
    width: 1280,
    height: 720,
    ...value,
  },
});

export const imageFieldJson = (value?: ImageField['value']) => ({
  jsonValue: imageField(value),
});

export const booleanField = (value: boolean): Field<boolean> => ({
  value,
});

export const booleanFieldJson = (value: boolean) => ({
  jsonValue: booleanField(value),
});

export const numberField = (value: number): Field<number> => ({
  value,
});

export const numberFieldJson = (value: number) => ({
  jsonValue: numberField(value),
});
