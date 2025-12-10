// @ts-nocheck
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Plus, Minus } from 'lucide-react';
import { RichText, Text, type Field } from '@sitecore-content-sdk/nextjs';

import { AccordionProps } from './accordion.props';
import styles from './Accordion.module.scss';

import { cn } from '@/lib/utils';
import { NoDataFallback } from '@/utils/NoDataFallback';

const DEFAULT_VISIBLE_ITEMS = 3;

type NormalizedItem = {
  id: string;
  question?: Field<string>;
  answer?: Field<string>;
};

const normalizeColor = (value?: string): string | undefined => {
  if (!value) return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;

  if (trimmed.startsWith('#') || trimmed.startsWith('rgb') || trimmed.startsWith('hsl')) {
    return trimmed;
  }

  if (/^[0-9a-fA-F]{3,8}$/.test(trimmed)) {
    return `#${trimmed}`;
  }

  return trimmed;
};

const isTruthyFlag = (value?: string | null): boolean => {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return normalized === '1' || normalized === 'true' || normalized === 'yes';
};

export const Default: React.FC<AccordionProps> = ({ fields, params, rendering }) => {
  const datasource = fields?.data?.datasource;
  const items = datasource?.faqItems?.results ?? [];

  const accordionId = useId();

  const normalizedItems = useMemo<NormalizedItem[]>(
    () =>
      items
        .map((item, index) => ({
          id: `${accordionId}-item-${index}`,
          question: item?.question?.jsonValue,
          answer: item?.answer?.jsonValue,
        }))
        .filter((item) => {
          const questionValue = item.question?.value?.trim();
          const answerValue = item.answer?.value?.trim();
          return Boolean(questionValue?.length || answerValue?.length);
        }),
    [accordionId, items]
  );

  const initialVisibleItems = useMemo(() => {
    const provided = params?.initialVisibleItems;
    const parsed = provided ? Number.parseInt(provided, 10) : NaN;
    return Number.isFinite(parsed) && parsed > 0 ? parsed : DEFAULT_VISIBLE_ITEMS;
  }, [params?.initialVisibleItems]);

  const loadMoreEnabled = isTruthyFlag(datasource?.loadMoreEnabled?.jsonValue?.value);
  const shouldEnableLoadMore = loadMoreEnabled && normalizedItems.length > initialVisibleItems;

  const [showAllItems, setShowAllItems] = useState(!shouldEnableLoadMore);
  const [openItem, setOpenItem] = useState<string | undefined>(undefined);
  const [contentHeights, setContentHeights] = useState<Record<string, number>>({});
  const contentRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const cleanupCallbacks = useRef<Map<string, () => void>>(new Map());
  const refCallbacks = useRef<Map<string, (node: HTMLDivElement | null) => void>>(new Map());

  useEffect(() => {
    setShowAllItems(!shouldEnableLoadMore);
  }, [shouldEnableLoadMore, normalizedItems.length]);

  useEffect(() => {
    if (openItem && !normalizedItems.some((item) => item.id === openItem)) {
      setOpenItem(undefined);
    }
  }, [normalizedItems, openItem]);

  useEffect(() => {
    return () => {
      cleanupCallbacks.current.forEach((cleanup) => cleanup());
      cleanupCallbacks.current.clear();
      contentRefs.current.clear();
      refCallbacks.current.clear();
    };
  }, []);

  if (!datasource || !normalizedItems.length || !datasource.title?.jsonValue || !datasource.subtitle?.jsonValue) {
    return <NoDataFallback componentName={rendering?.componentName ?? 'Accordion'} />;
  }

  const itemsToRender = showAllItems || !shouldEnableLoadMore
    ? normalizedItems
    : normalizedItems.slice(0, initialVisibleItems);

  const loadMoreButtonText =
    datasource?.loadMoreButtonText?.jsonValue?.value?.trim() || 'Load More';

  const backgroundColor = normalizeColor(datasource?.backgroundColor?.jsonValue?.value);

  const getContentRef = useCallback(
    (id: string) => {
      if (refCallbacks.current.has(id)) {
        return refCallbacks.current.get(id)!;
      }

      const callback = (node: HTMLDivElement | null) => {
        const existingCleanup = cleanupCallbacks.current.get(id);
        if (existingCleanup) {
          existingCleanup();
          cleanupCallbacks.current.delete(id);
        }

        if (!node) {
          contentRefs.current.delete(id);
          setContentHeights((prev) => {
            if (!(id in prev)) {
              return prev;
            }
            const { [id]: _removed, ...rest } = prev;
            return rest;
          });
          return;
        }

        contentRefs.current.set(id, node);

        const updateHeight = () => {
          const height = node.scrollHeight;
          setContentHeights((prev) => {
            if (prev[id] === height) return prev;
            return {
              ...prev,
              [id]: height,
            };
          });
        };

        // Initial measurement after layout
        updateHeight();
        if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
          window.requestAnimationFrame(updateHeight);
        } else {
          updateHeight();
        }

        if (typeof window !== 'undefined') {
          const win = window as Window & typeof globalThis;

          if (typeof win.ResizeObserver === 'function') {
            const observer = new win.ResizeObserver(() => {
              updateHeight();
            });
            observer.observe(node);
            cleanupCallbacks.current.set(id, () => observer.disconnect());
          } else if (
            typeof win.addEventListener === 'function' &&
            typeof win.removeEventListener === 'function'
          ) {
            const handleResize = () => updateHeight();
            win.addEventListener('resize', handleResize);
            cleanupCallbacks.current.set(id, () => {
              win.removeEventListener('resize', handleResize);
            });
          } else {
            cleanupCallbacks.current.set(id, () => {});
          }
        } else {
          cleanupCallbacks.current.set(id, () => {});
        }
      };

      refCallbacks.current.set(id, callback);
      return callback;
    },
    []
  );

  const handleValueChange = useCallback((value: string) => {
    setOpenItem(value || undefined);
  }, []);

  return (
    <section
      className={cn(styles.accordion, 'component', 'component-accordion')}
      data-component="Accordion"
      style={backgroundColor ? ({ '--accordion-background': backgroundColor } as CSSProperties) : undefined}
    >
      <div className={styles.inner}>
        <header className={styles.header}>
          <Text tag="h2" className={styles.title} field={datasource.title.jsonValue} />
          <Text tag="p" className={styles.subtitle} field={datasource.subtitle.jsonValue} />
          {datasource.introductionText?.jsonValue && (
            <RichText className={styles.introduction} field={datasource.introductionText.jsonValue} />
          )}
        </header>

        <AccordionPrimitive.Root
          type="single"
          collapsible
          value={openItem}
          onValueChange={handleValueChange}
          className={styles.items}
        >
          {itemsToRender.map((item) => {
            const isOpen = openItem === item.id;
            const contentStyle = contentHeights[item.id]
              ? ({ '--accordion-content-max-height': `${contentHeights[item.id]}px` } as CSSProperties)
              : undefined;
            return (
              <AccordionPrimitive.Item key={item.id} value={item.id} className={styles.item}>
                <AccordionPrimitive.Header>
                  <AccordionPrimitive.Trigger className={styles.trigger}>
                    <span className={styles.question}>
                      <Text tag="span" field={item.question} />
                    </span>
                    <span className={styles.icon} aria-hidden="true">
                      {isOpen ? (
                        <Minus strokeWidth={1.5} />
                      ) : (
                        <Plus strokeWidth={1.5} />
                      )}
                    </span>
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                <AccordionPrimitive.Content
                  className={styles.content}
                  data-open={isOpen}
                  ref={getContentRef(item.id)}
                  style={contentStyle}
                >
                  {item.answer && <RichText className={styles.answer} field={item.answer} />}
                </AccordionPrimitive.Content>
              </AccordionPrimitive.Item>
            );
          })}
        </AccordionPrimitive.Root>

        {shouldEnableLoadMore && !showAllItems && (
          <div className={styles.loadMoreWrapper}>
            <button
              type="button"
              className={styles.loadMore}
              onClick={() => setShowAllItems(true)}
            >
              {loadMoreButtonText}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Default;
