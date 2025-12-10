// @ts-nocheck
import { Field, LinkField } from '@sitecore-content-sdk/nextjs';

import { ComponentProps } from '@/lib/component-props';

interface AccordionItemDatasource {
  question?: {
    jsonValue?: Field<string>;
  };
  answer?: {
    jsonValue?: Field<string>;
  };
  supportLink?: {
    jsonValue?: LinkField;
  };
}

export interface AccordionItemFields {
  data?: {
    datasource?: AccordionItemDatasource;
  };
}

export interface AccordionItemProps extends ComponentProps {
  fields: AccordionItemFields;
}

