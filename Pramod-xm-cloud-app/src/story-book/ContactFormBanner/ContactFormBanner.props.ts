// @ts-nocheck
import { Field, LinkField } from '@sitecore-content-sdk/nextjs';

import { ComponentProps } from '@/lib/component-props';

interface ContactFormBannerDatasource {
  title?: {
    jsonValue?: Field<string>;
  };
  description?: {
    jsonValue?: Field<string>;
  };
  primaryCta?: {
    jsonValue?: LinkField;
  };
  phoneNumber?: {
    jsonValue?: Field<string>;
  };
  backgroundTheme?: {
    jsonValue?: Field<string>;
  };
}

export interface ContactFormBannerFields {
  data?: {
    datasource?: ContactFormBannerDatasource;
  };
}

export interface ContactFormBannerProps extends ComponentProps {
  fields: ContactFormBannerFields;
}
