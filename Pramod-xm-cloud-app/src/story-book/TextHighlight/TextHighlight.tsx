// @ts-nocheck
"use client";
import type { CSSProperties, FC } from 'react';
import { useEffect, useState } from 'react';
import { useSitecore, type Field } from '@sitecore-content-sdk/nextjs';

import styles from './TextHighlight.module.scss';
import type { TextHighlightTheme } from './TextHighlight.props';
import { cn } from '@/lib/utils';
import { NoDataFallback } from '@/utils/NoDataFallback';

const THEME_COLORS: Record<TextHighlightTheme, string> = {
  light: '#f9f9f9',
  grey: '#e8e8e8',
  red: '#eb0045',
  yellow: '#f9e244',
};

const asTextField = (f: any): Field<string> | undefined => {
  if (!f) return undefined;
  const v = f?.jsonValue ?? f;
  if (v == null) return undefined;
  if (typeof v === 'string') return { value: v } as Field<string>;
  if (typeof v?.value === 'string') return v as Field<string>;
  return undefined;
};

const normalizeString = (value?: string): string => value?.trim() ?? '';

const resolveThemeColor = (theme?: TextHighlightTheme | string): string | undefined => {
  if (!theme) return undefined;
  const key = String(theme).toLowerCase() as TextHighlightTheme;
  return THEME_COLORS[key];
};

const TextHighlight: FC<any> = ({ className, fields, rendering }) => {
  const { page } = useSitecore();
  const isEditing = page.mode.isEditing;

  // Resolve datasource from multiple shapes (including rendering.fields) and allow root-level fields
  const initialDs: any =
    (fields as any)?.data?.datasource ??
    (fields as any)?.datasource ??
    (fields as any) ??
    ((rendering as any)?.fields ?? {});

  const dsId = (rendering as any)?.dataSource || (rendering as any)?.datasource || undefined;
  const [loadedDs, setLoadedDs] = useState<any | null>(null);

  // If we have a datasource id on the rendering but fields are empty, fetch from API
  const hasInitialContent = Boolean(
    initialDs && (initialDs.title || initialDs.subtitle || initialDs.subTitle || initialDs.eyebrow || initialDs.content)
  );
  useEffect(() => {
    const shouldLoad = !!dsId && !hasInitialContent && !loadedDs;
    if (!shouldLoad) return;
    const site = process.env.NEXT_PUBLIC_DEFAULT_SITE_NAME || 'brighthorizons';
    const lang = process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE || 'en';
    fetch(`/api/sitecore-datasource?id=${encodeURIComponent(dsId)}&site=${encodeURIComponent(site)}&lang=${encodeURIComponent(lang)}`)
      .then((r) => r.json())
      .then((json) => {
        if (json?.fields) {
          setLoadedDs(json.fields);
        }
      })
      .catch(() => undefined);
  }, [dsId, hasInitialContent, loadedDs]);

  // Unwrap nested fields if present
  const ds: any = loadedDs ?? (initialDs && typeof initialDs === 'object' && initialDs.fields ? initialDs.fields : initialDs);

  // Helper: case-insensitive field access
  const pickCI = (obj: any, names: string[]) => {
    if (!obj) return undefined;
    const keys = Object.keys(obj);
    for (const n of names) {
      const k = keys.find((kk) => kk.toLowerCase() === n.toLowerCase());
      if (k && obj[k] != null) return obj[k];
    }
    return undefined;
  };

  // Map datasource fields
  const eyebrowField = asTextField(pickCI(ds, ['eyebrow', 'eyebrowLabel', 'label', 'pretitle', 'preTitle']));
  const titleField = asTextField(pickCI(ds, ['title', 'heading']));
  const subtitleField = asTextField(pickCI(ds, ['subtitle', 'subTitle', 'leftTitle', 'leftHeading']));
  const contentField = asTextField(pickCI(ds, ['content', 'body', 'text', 'richText']));
  const themeField = asTextField(pickCI(ds, ['theme', 'background', 'backgroundColor']));

  const eyebrow = normalizeString(eyebrowField?.value);
  const title = normalizeString(titleField?.value);
  const subtitle = normalizeString(subtitleField?.value);
  const content = normalizeString(contentField?.value);
  const themeColor = resolveThemeColor(themeField?.value);

  const containerStyle: CSSProperties | undefined = themeColor
    ? ({ '--text-highlight-bg': themeColor } as CSSProperties)
    : undefined;

  // If a separate subtitle isn't provided, extract first <h3> in content as left column
  const h3Match = !subtitle ? content.match(/<h3[^>]*>[\s\S]*?<\/h3>/i) : null;
  const leftHtml = !subtitle ? h3Match?.[0] || '' : '';
  const rightHtml = subtitle ? content : h3Match ? content.replace(h3Match[0], '') : content;

  const hasAny = Boolean(title || leftHtml || rightHtml || eyebrow);
  const hasDatasourceId = Boolean(dsId);
  if (!hasAny && !isEditing && !hasDatasourceId) {
    return <NoDataFallback componentName={rendering?.componentName ?? 'TextHighlight'} />;
  }

  return (
    <section
      className={cn(styles.textHighlight, 'component', 'text-highlight', className)}
      data-component='TextHighlight'
      style={containerStyle}
    >
      <div className={styles.container}>
        <div className={styles.inner}>
          {eyebrow && <div className={styles.eyebrow}>{eyebrow}</div>}
          {title && <h2 className={styles.title}>{title}</h2>}
          {(subtitle || leftHtml || rightHtml) && (
            <div className={styles.content}>
              <div className={styles.left}>
                {subtitle ? (
                  <h3>{subtitle}</h3>
                ) : (
                  // eslint-disable-next-line react/no-danger
                  <div dangerouslySetInnerHTML={{ __html: leftHtml }} />
                )}
              </div>
              <div
                className={styles.right}
                // eslint-disable-next-line react/no-danger
                dangerouslySetInnerHTML={{ __html: rightHtml }}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TextHighlight;
