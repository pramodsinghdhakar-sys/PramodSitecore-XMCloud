// @ts-nocheck
import { useMemo } from 'react';
import { Link, Text, useSitecore, type Field, type LinkField } from '@sitecore-content-sdk/nextjs';
import { FileText, FileSpreadsheet, File, Download } from 'lucide-react';

import styles from './Downloads.module.scss';
import { DownloadsProps } from './Downloads.props';

import { cn } from '@/lib/utils';
import { NoDataFallback } from '@/utils/NoDataFallback';

type FileIconType = 'pdf' | 'docx' | 'xlsx' | 'doc' | 'xls' | 'default';

const FILE_TYPE_ICONS: Record<FileIconType, React.ComponentType<{ className?: string }>> = {
  pdf: FileText,
  docx: FileText,
  doc: FileText,
  xlsx: FileSpreadsheet,
  xls: FileSpreadsheet,
  default: File,
};

interface NormalizedDownloadItem {
  id: string;
  displayName?: Field<string>;
  description?: Field<string>;
  fileLink?: LinkField;
  fileType: string;
  fileSize?: string;
}

const getFileTypeFromUrl = (url?: string): string => {
  if (!url) return 'default';
  const extension = url.split('.').pop()?.toLowerCase() || '';
  return extension || 'default';
};

const normalizeFileType = (
  fileType?: Field<string>,
  fileLink?: LinkField
): FileIconType => {
  const typeValue = fileType?.value?.trim().toLowerCase();
  if (typeValue && typeValue in FILE_TYPE_ICONS) {
    return typeValue as FileIconType;
  }

  const urlType = getFileTypeFromUrl(fileLink?.value?.href);
  if (urlType in FILE_TYPE_ICONS) {
    return urlType as FileIconType;
  }

  return 'default';
};

const getFileIcon = (iconType: FileIconType) => {
  return FILE_TYPE_ICONS[iconType] || FILE_TYPE_ICONS.default;
};

const formatFileType = (type: string): string => {
  return type.toUpperCase();
};

export const Default: React.FC<DownloadsProps> = ({ fields, rendering }) => {
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;

  const datasource = fields?.data?.datasource;
  const titleField = datasource?.title?.jsonValue;

  const normalizedItems = useMemo<NormalizedDownloadItem[]>(() => {
    const downloadItems = datasource?.downloadItems?.results ?? [];
    return downloadItems
      .map((item, index) => {
        const displayName = item?.displayName?.jsonValue;
        const description = item?.description?.jsonValue;
        const fileLink = item?.fileLink?.jsonValue;
        const fileType = item?.fileType?.jsonValue;
        const fileSizeOverride = item?.fileSizeOverride?.jsonValue;

        const normalizedFileType = normalizeFileType(fileType, fileLink);

        return {
          id: `download-item-${index}`,
          displayName,
          description,
          fileLink,
          fileType: normalizedFileType,
          fileSize: fileSizeOverride?.value?.trim() || undefined,
        };
      })
      .filter((item) => {
        if (isPageEditing) return true;
        return Boolean(
          item.displayName?.value?.trim() && item.fileLink?.value?.href
        );
      })
      .slice(0, 8); // Limit to 8 items as per spec
  }, [datasource?.downloadItems?.results, isPageEditing]);

  if (!datasource || (normalizedItems.length === 0 && !isPageEditing)) {
    return <NoDataFallback componentName={rendering?.componentName ?? 'Downloads'} />;
  }

  return (
    <section
      className={cn(styles.downloads, 'component downloads py-12 md:py-16')}
      data-component="Downloads"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        {titleField && (
          <div className="mb-8 md:mb-12">
            <Text tag="h2" className={cn(styles.title)} field={titleField} />
          </div>
        )}

        {normalizedItems.length > 0 && (
          <ul className="m-0 flex list-none flex-col gap-0 p-0">
            {normalizedItems.map((item) => {
              const displayFileType = formatFileType(item.fileType);
              const href = item.fileLink?.value?.href || '#';

              return (
                <li key={item.id} className={cn(styles.item)}>
                  <div className="flex items-center justify-between gap-4 py-5 md:py-6">
                    <div className="flex min-w-0 flex-1 items-center gap-4">
                      {item.fileLink ? (
                        <Link
                          field={item.fileLink}
                          className={cn(styles.itemTextLink)}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.displayName && (
                            <Text tag="span" className={cn(styles.itemName)} field={item.displayName} />
                          )}
                          <span className={cn(styles.itemMetaInline)}>
                            ({displayFileType}
                            {item.fileSize ? `, ${item.fileSize}` : ''})
                          </span>
                        </Link>
                      ) : (
                        <span className={cn(styles.itemTextLink)} aria-disabled="true">
                          {item.displayName && (
                            <Text tag="span" className={cn(styles.itemName)} field={item.displayName} />
                          )}
                          <span className={cn(styles.itemMetaInline)}>
                            ({displayFileType}
                            {item.fileSize ? `, ${item.fileSize}` : ''})
                          </span>
                        </span>
                      )}
                    </div>
                    {item.fileLink ? (
                      <a
                        href={href}
                        className={cn(styles.itemAction)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Download"
                      >
                        <Download className={cn(styles.downloadIcon)} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className={cn(styles.itemAction)} aria-hidden="true">
                        <Download className={cn(styles.downloadIcon)} aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};

export default Default;
