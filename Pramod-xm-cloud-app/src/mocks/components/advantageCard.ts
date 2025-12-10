// @ts-nocheck
import type { AdvantageCardProps } from '@/components/AdvantageCards/AdvantageCards.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, richTextFieldJson, textFieldJson } from '@/mocks/fields';

export const createAdvantageCardProps = (
  overrides: Partial<AdvantageCardProps> = {}
): AdvantageCardProps => ({
  rendering: createMockRendering('AdvantageCard'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        sectionTitle: textFieldJson('Advantages at a glance'),
        cards: {
          targetItems: [
            {
              icon: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/2020-09/CWS%20Benefit%20Solution%20outpatient%20Care.svg',
                width: 64,
                height: 64,
                alt: 'Focus on residents icon',
              }),
              title: textFieldJson('Focus on residents'),
              bodyCopy: richTextFieldJson(
                '<p>Because the health of your residents is as important to us as it is to you, our textiles are skin-friendly and are cleaned according to strict hygiene regulations. Textiles feel good and protects risk groups from infections.</p>'
              ),
            },
            {
              icon: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/2020-06/CWS%20Solution%20Workwear%20Protecting%20Employees.svg',
                width: 64,
                height: 64,
                alt: 'Safety for employees icon',
              }),
              title: textFieldJson('Safety for employees'),
              bodyCopy: richTextFieldJson(
                '<p>When cleaning household laundry and carer clothes, we use certified washing procedures in accordance with RAL hygiene certificates (RAL 992 1-4). These high cleaning standards also guard against pathogens and protect your nursing staff.</p>'
              ),
            },
            {
              icon: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/2020-09/CWS%20Benefit%20Reduce%20Time%20and%20Costs.svg',
                width: 64,
                height: 64,
                alt: 'Attractive service and price model icon',
              }),
              title: textFieldJson('Attractive service and price model'),
              bodyCopy: richTextFieldJson(
                '<p>Together with you, we will find an individual and economical way to organize your textile services for outpatient care. Thanks to flexible service and price models you\'ll receive exactly the performance you need.</p>'
              ),
            },
          ],
        },
      },
    },
  },
  ...overrides,
});

export const createAdvantageCardMock = createAdvantageCardProps;

