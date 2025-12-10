// @ts-nocheck
'use client';

import { CSSProperties } from 'react';
import { Link, Text, useSitecore, type Field, type LinkField } from '@sitecore-content-sdk/nextjs';
import { Phone } from 'lucide-react';

import styles from './ContactFormBanner.module.scss';
import { ContactFormBannerProps } from './ContactFormBanner.props';

import { cn } from '@/lib/utils';
import { NoDataFallback } from '@/utils/NoDataFallback';
import { hasLinkField } from '@/utils/sitecoreFields';

const THEME_COLORS: Record<string, { background: string; text: string }> = {
  yellow: {
    background: '#f9e244',
    text: '#000000',
  },
  workwear: {
    background: '#f9e244',
    text: '#000000',
  },
  red: {
    background: '#eb0045',
    text: '#ffffff',
  },
  dark: {
    background: '#1a1a1a',
    text: '#ffffff',
  },
  white: {
    background: '#ffffff',
    text: '#121212',
  },
};

type SafeField<T> = Field<T> | undefined;

const normalizeThemeKey = (theme?: SafeField<string>): string => {
  const value = theme?.value ?? '';
  return value.trim().toLowerCase();
};

const getThemeColors = (
  theme?: SafeField<string>
): { background: string; text: string } => {
  const key = normalizeThemeKey(theme) as keyof typeof THEME_COLORS;
  return THEME_COLORS[key] ?? THEME_COLORS.yellow;
};

const formatPhoneNumber = (phone: string): string => {
  return phone.trim();
};

const getPhoneHref = (phone: string): string => {
  const cleanPhone = phone.replace(/\s+/g, '');
  return `tel:${cleanPhone}`;
};

const asTextField = (f: any): Field<string> | undefined => {
  if (!f) return undefined;
  const v = f?.jsonValue ?? f;
  if (v == null) return undefined;
  if (typeof v === 'string') return { value: v } as Field<string>;
  if (typeof v?.value === 'string') return v as Field<string>;
  return undefined;
};

const asLinkField = (f: any): LinkField | undefined => {
  if (!f) return undefined;
  const v = f?.jsonValue ?? f;
  if (v?.value) return v as LinkField;
  return undefined;
};

export const Default: React.FC<ContactFormBannerProps> = (props) => {
  const { fields, rendering } = props;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;

  // Resolve datasource from known shapes. Prefer Content SDK shape (fields.data.datasource),
  // but fallback to direct fields.datasource if needed.
  const datasource =
    (fields as any)?.data?.datasource ?? (fields as any)?.datasource ?? (fields as any);

  // eslint-disable-next-line no-console
  console.debug('ContactFormBanner props.debug', {
    hasFields: Boolean(fields),
    hasDataDatasource: Boolean((fields as any)?.data?.datasource),
    hasDirectDatasource: Boolean((fields as any)?.datasource),
  });
  // eslint-disable-next-line no-console
  console.debug('ContactFormBanner props.raw', props);
  const titleField = asTextField(datasource?.title);
  const descriptionField = asTextField(datasource?.description);
  const primaryCtaField = asLinkField(datasource?.primaryCta);
  const phoneNumberField = asTextField(datasource?.phoneNumber);
  const themeField = asTextField(datasource?.backgroundTheme);

  // Validation: only require a datasource. Allow missing fields (CTA/phone/title) and render gracefully.
  if (!datasource) {
    return (
      <NoDataFallback componentName={rendering?.componentName ?? 'ContactFormBanner'} />
    );
  }

  const themeColors = getThemeColors(themeField);
  const hasPhoneNumber = Boolean(phoneNumberField?.value?.trim());
  const primaryCta = hasLinkField(primaryCtaField) ? primaryCtaField : undefined;

  const bannerStyle: CSSProperties = {
    '--banner-bg': themeColors.background,
    '--banner-text': themeColors.text,
  } as CSSProperties;

  return (
    <section
      className={cn(styles.banner, 'component', 'contact-form-banner')}
      data-component="ContactFormBanner"
      style={bannerStyle}
    >
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textContent}>
            {titleField?.value && (
              <Text tag="h2" className={styles.title} field={titleField} />
            )}
            {descriptionField?.value && (
              <Text tag="p" className={styles.description} field={descriptionField} />
            )}
          </div>

          <div className={styles.actions}>
            {primaryCta && (
              <Link field={primaryCta} className={styles.ctaButton}>
                {primaryCta.value?.text || 'Contact Us'}
              </Link>
            )}

            {hasPhoneNumber && phoneNumberField?.value && (
              <div className={styles.phoneWrapper}>
                <a
                  href={getPhoneHref(phoneNumberField.value)}
                  className={styles.phoneLink}
                  aria-label={`Call ${formatPhoneNumber(phoneNumberField.value)}`}
                >
                  <Phone className={styles.phoneIcon} strokeWidth={2} aria-hidden="true" />
                  <span className={styles.phoneText}>
                    {formatPhoneNumber(phoneNumberField.value)}
                  </span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Default;
