// @ts-nocheck
import { Text, useSitecore, type Field } from '@sitecore-content-sdk/nextjs';

import styles from './SimpleHeading.module.scss';
import type { SimpleHeadingProps } from './SimpleHeading.props';

import { cn } from '@/lib/utils';
import { NoDataFallback } from '@/utils/NoDataFallback';

const VALID_HEADING_LEVELS = ['H2', 'H3', 'H4'] as const;
type HeadingLevel = (typeof VALID_HEADING_LEVELS)[number];

const normalizeHeadingLevel = (levelField?: Field<string>): HeadingLevel => {
  const value = levelField?.value?.trim().toUpperCase();
  if (value && (VALID_HEADING_LEVELS as readonly string[]).includes(value)) {
    return value as HeadingLevel;
  }
  return 'H2';
};

const getHeadingTag = (level: HeadingLevel): 'h2' | 'h3' | 'h4' => {
  return level.toLowerCase() as 'h2' | 'h3' | 'h4';
};

const hasHeadingContent = (
  field?: Field<string>,
  isEditing?: boolean
): boolean => {
  if (!field) {
    return false;
  }

  const value = field.value;
  if (typeof value === 'string') {
    return value.trim().length > 0 || Boolean(isEditing);
  }

  return Boolean(isEditing);
};

const SimpleHeading: React.FC<SimpleHeadingProps> = (props) => {
  const { fields, rendering, className } = props;
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;

  const datasource = fields?.data?.datasource;
  const headingTextField = datasource?.headingText?.jsonValue;
  const headingLevelField = datasource?.headingLevel?.jsonValue;

  if (
    !datasource ||
    !headingTextField ||
    (!hasHeadingContent(headingTextField, isPageEditing) && !isPageEditing)
  ) {
    return (
      <NoDataFallback
        componentName={rendering?.componentName ?? 'SimpleHeading'}
      />
    );
  }

  const headingLevel = normalizeHeadingLevel(headingLevelField);
  const HeadingTag = getHeadingTag(headingLevel);
  const rawText = (headingTextField?.value ?? '').toString().trim();
  const isQuoted = /^([“"])?.+([”"])$/.test(rawText);

  return (
    <div
      className={cn(
        'w-full m-0 p-0 font-heading text-left',
        styles.simpleHeading,
        'component',
        'simple-heading',
        className
      )}
      data-component="SimpleHeading"
      data-heading-level={headingLevel}
    >
      {isQuoted && HeadingTag === 'h4' ? (
        <blockquote className="my-12 mx-auto max-w-4xl p-0 text-center">
          <h4 className={cn(styles.heading, 'm-0 p-0 text-2xl font-bold leading-tight tracking-tight md:text-3xl lg:text-4xl')}>
            <em className="italic">
              <Text tag="span" field={headingTextField} />
            </em>
          </h4>
        </blockquote>
      ) : (
        <Text 
          tag={HeadingTag} 
          className={cn(
            styles.heading, 
            'm-0 p-0 font-bold leading-tight tracking-tight',
            HeadingTag === 'h2' && 'text-4xl md:text-5xl lg:text-6xl',
            HeadingTag === 'h3' && 'text-3xl md:text-4xl lg:text-5xl',
            HeadingTag === 'h4' && 'text-2xl md:text-3xl lg:text-4xl'
          )} 
          field={headingTextField} 
        />
      )}
    </div>
  );
};

export default SimpleHeading;
