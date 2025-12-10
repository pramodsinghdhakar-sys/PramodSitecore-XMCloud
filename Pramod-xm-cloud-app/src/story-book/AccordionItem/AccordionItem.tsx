// @ts-nocheck
import { useId, useState } from 'react';
import { RichText, Text, useSitecore } from '@sitecore-content-sdk/nextjs';
import { Minus, Plus } from 'lucide-react';

import styles from './AccordionItem.module.scss';
import { AccordionItemProps } from './accordion-item.props';

import { cn } from '@/lib/utils';
import { NoDataFallback } from '@/utils/NoDataFallback';

export const Default: React.FC<AccordionItemProps> = ({ fields, rendering }) => {
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;

  const datasource = fields?.data?.datasource;
  const questionField = datasource?.question?.jsonValue;
  const answerField = datasource?.answer?.jsonValue;
  // supportLink removed as per requirement

  const questionText = questionField?.value?.trim() ?? '';
  const answerHtml = answerField?.value?.trim() ?? '';
  const hasCoreContent = questionText.length > 0 && answerHtml.length > 0;

  if (!datasource || (!hasCoreContent && !isPageEditing)) {
    return <NoDataFallback componentName={rendering?.componentName ?? 'AccordionItem'} />;
  }

  const [isOpen, setIsOpen] = useState(false);
  const triggerId = useId();
  const contentId = `${triggerId}-content`;

  return (
    <article
      className={cn(styles.item, 'component', 'accordion-item')}
      data-component="AccordionItem"
    >
      <div className={styles.header}>
        <button
          id={triggerId}
          type="button"
          className={styles.trigger}
          aria-expanded={isOpen}
          aria-controls={contentId}
          data-open={isOpen ? 'true' : 'false'}
          onClick={() => setIsOpen((open) => !open)}
        >
          <Text tag="span" className={styles.question} field={questionField} editable />
          <span className={styles.icon} aria-hidden="true">
            {isOpen ? <Minus strokeWidth={2} /> : <Plus strokeWidth={2} />}
          </span>
        </button>
      </div>

      <div
        id={contentId}
        role="region"
        aria-labelledby={triggerId}
        className={cn(styles.panel, isOpen && styles.panelOpen)}
        data-open={isOpen ? 'true' : 'false'}
      >
        <div className={styles.panelInner}>
          <RichText className={styles.answer} field={answerField} editable />
        </div>
      </div>
    </article>
  );
};

export default Default;
