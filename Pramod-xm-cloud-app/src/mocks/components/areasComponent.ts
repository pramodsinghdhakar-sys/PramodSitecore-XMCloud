// @ts-nocheck
import type { AreasComponentProps } from '@/components/AreasComponent/AreasComponent.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, richTextFieldJson, textFieldJson } from '@/mocks/fields';

export const createAreasComponentProps = (
  overrides: Partial<AreasComponentProps> = {}
): AreasComponentProps => ({
  rendering: createMockRendering('AreasComponent'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('We also support you in other areas'),
        centerImage: imageFieldJson({
          src: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?w=800&auto=format&fit=crop&q=80',
          width: 800,
          height: 800,
          alt: 'Healthcare professionals working together',
        }),
        defaultAreaCard: {
          targetItem: {
            icon: imageFieldJson({
              src: 'https://api.iconify.design/mdi/domain.svg?color=%230066cc',
              width: 48,
              height: 48,
              alt: 'BrightHorizons Areas icon',
            }),
            tag: textFieldJson(''),
            title: textFieldJson('Health and social care'),
            description: richTextFieldJson(
              '<p>BrightHorizons is your service partner when it comes to efficient laundry management in the health and social care sector. However, we are also active in other areas where the health and protection of people is a priority. For example, fire safety, cleanrooms and workwear.</p>'
            ),
            ctaText: textFieldJson(''),
            ctaLink: linkFieldJson({
              href: '',
              text: '',
            }),
          },
        },
        areaCards: {
          targetItems: [
            {
              icon: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/2020-06/CWS-Hygiene.svg',
                width: 48,
                height: 48,
                alt: 'Patient care icon',
              }),
              tag: textFieldJson('Hygiene'),
              title: textFieldJson('Services and Consumables'),
              description: richTextFieldJson(
                '<p>With BrightHorizons, you have an experienced partner by your side for all hygiene-related matters, for example, when it comes to exceptional and secure washrooms or great hygiene and infection protection. We also carry popular product lines in our range, from disinfectant dispensers to self-cleaning toilet seats.</p>'
              ),
              ctaText: textFieldJson('Go to area page'),
              ctaLink: linkFieldJson({
                href: 'https://www.cws.com/en/healthcare',
                text: 'Go to area page',
              }),
            },
            {
              icon: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/2020-06/CWS-Workwear.svg',
                width: 48,
                height: 48,
                alt: 'Facility hygiene icon',
              }),
              tag: textFieldJson('Workwear'),
              title: textFieldJson('Rental Solutions'),
              description: richTextFieldJson(
                '<p>Many activities require smart, resilient work clothing. BrightHorizons dresses your employees, provides personal protective equipment, designs corporate fashion and cleans and keeps your clothing looking top notch. We also take care of everything to do with work attire, if you wish. Protection to the highest degree and individual comfort are top priorities for us.</p>'
              ),
              ctaText: textFieldJson('Go to area page'),
              ctaLink: linkFieldJson({
                href: 'https://www.cws.com/en/healthcare',
                text: 'Go to area page',
              }),
            },
            {
              icon: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/2020-06/CWS%20Solution%20Floor%20Care%20Entry%20Areas.svg',
                width: 48,
                height: 48,
                alt: 'Digital services icon',
              }),
              tag: textFieldJson('Floor Care'),
              title: textFieldJson('Dust Control Mats'),
              description: richTextFieldJson(
                '<p>You can rent and buy dust control mats from BrightHorizons in all colours and designs, even sporting your own company logo if you prefer. In addition, we excel in making sure your entrance area is set up safely and we can also advise you on health in the workplace.</p>'
              ),
              ctaText: textFieldJson('Go to area page'),
              ctaLink: linkFieldJson({
                href: 'https://www.cws.com/en/healthcare',
                text: 'Go to area page',
              }),
            },
            {
              icon: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/2020-06/CWS-Fire-Safety.svg',
                width: 48,
                height: 48,
                alt: 'Infection control icon',
              }),
              tag: textFieldJson('Fire Safety'),
              title: textFieldJson('Equipment, plans and trainings'),
              description: richTextFieldJson(
                '<p>Fire safety is just one of the many BrightHorizons products and solutions offering you optimal safety and protection. Discover the other areas of our work.</p>'
              ),
              ctaText: textFieldJson('Go to area page'),
              ctaLink: linkFieldJson({
                href: 'https://www.cws.com/en/healthcare',
                text: 'Go to area page',
              }),
            },
            {
              icon: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/2025-03/CWS-Cleanrooms-new.svg',
                width: 48,
                height: 48,
                alt: 'Sustainability icon',
              }),
              tag: textFieldJson('Cleanrooms'),
              title: textFieldJson('Clean Workplace Solutions'),
              description: richTextFieldJson(
                '<p>Whether in industry, trade, or healthcare - if you work in cleanrooms, you expect the highest level of safety. That is why BrightHorizons not only offers classic cleanroom products and solutions such as clothing, mops, and airlocks, but is constantly working on new concepts for you. For example, when it comes to emergency plans and quality control in your company.</p>'
              ),
              ctaText: textFieldJson('Go to area page'),
              ctaLink: linkFieldJson({
                href: 'https://www.cws.com/en/healthcare',
                text: 'Go to area page',
              }),
            },
          ],
        },
      },
    },
  },
  ...overrides,
});
export const createAreasComponentMock = createAreasComponentProps;
