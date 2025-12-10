// @ts-nocheck
import { Field, LinkField } from '@sitecore-content-sdk/nextjs';

import { ComponentProps } from '@/lib/component-props';

interface DownloadItem {
  displayName?: {
    jsonValue?: Field<string>;
  };
  description?: {
    jsonValue?: Field<string>;
  };
  fileLink?: {
    jsonValue?: LinkField;
  };
  fileType?: {
    jsonValue?: Field<string>;
  };
  fileSizeOverride?: {
    jsonValue?: Field<string>;
  };
}

interface DownloadsDatasource {
  title?: {
    jsonValue?: Field<string>;
  };
  downloadItems?: {
    results?: DownloadItem[];
  };
}

export interface DownloadsFields {
  data?: {
    datasource?: DownloadsDatasource;
  };
}

export interface DownloadsProps extends ComponentProps {
  fields: DownloadsFields;
}
