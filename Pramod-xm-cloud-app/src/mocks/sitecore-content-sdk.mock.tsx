import React from 'react';

// Mock useSitecore hook
export const useSitecore = () => ({
  sitecoreContext: {
    pageState: 'normal',
    route: {
      placeholders: {},
    },
  },
  page: {
    mode: {
      isEditing: false,
    },
  },
});

// Mock Components
export const Text = ({ field, tag = 'span', editable, ...props }: any) => {
  if (!field?.value) return null;
  const Tag = tag;
  return <Tag {...props}>{field.value}</Tag>;
};

export const RichText = ({ field, tag = 'div', editable, ...props }: any) => {
  if (!field?.value) return null;
  const Tag = tag;
  return <Tag {...props} dangerouslySetInnerHTML={{ __html: field.value }} />;
};

export const Link = ({ field, editable, children, ...props }: any) => {
  if (!field?.value?.href) return null;
  return (
    <a href={field.value.href} {...props}>
      {children || field.value.text || field.value.href}
    </a>
  );
};

export const Image = ({ field, editable, ...props }: any) => {
  if (!field?.value?.src) return null;
  return <img src={field.value.src} alt={field.value.alt || ''} {...props} />;
};

export const Date = ({ field, render, ...props }: any) => {
  if (!field?.value) return null;
  return <span>{field.value}</span>; // Simplistic mock
};

export const File = ({ field, ...props }: any) => {
  if (!field?.value?.src) return null;
  return (
    <a href={field.value.src} {...props}>
      {field.value.title || field.value.src}
    </a>
  );
};

export const Placeholder = ({ name, rendering, ...props }: any) => {
  return (
    <div data-placeholder={name} className="mock-placeholder">
      Placeholder: {name}
    </div>
  );
};

export const getFieldValue = (rendering: any, fieldName: string) => {
  return rendering?.fields?.[fieldName];
};

export const SitecoreProvider = ({ children, ...props }: any) => {
  return <div data-sitecore-provider="true">{children}</div>;
};

export const LayoutServicePageState = {
  Normal: 'normal',
  Edit: 'edit',
  Preview: 'preview',
};

// Mock Types
export type Field<T = string> = {
  value: T;
  editable?: string;
};

export type ImageField = Field<{
  src: string;
  alt?: string;
  width?: string | number;
  height?: string | number;
}>;

export type LinkField = Field<{
  href: string;
  text?: string;
  target?: string;
  title?: string;
  class?: string;
}>;

export type FileField = Field<{
  src: string;
  title?: string;
  displayName?: string;
  size?: string;
}>;

export type Item = {
  name: string;
  displayName?: string;
  fields: Record<string, Field | unknown>;
};
