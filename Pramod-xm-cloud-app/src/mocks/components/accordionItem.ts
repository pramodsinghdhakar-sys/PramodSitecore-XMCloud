// @ts-nocheck
import type { AccordionItemProps } from '@/components/AccordionItem/accordion-item.props';
import { linkFieldJson, richTextFieldJson, textFieldJson } from '@/mocks/fields';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';

export const createAccordionItemProps = (
  overrides: Partial<AccordionItemProps> = {}
): AccordionItemProps => {
  const { params: paramsOverride, ...remainingOverrides } = overrides;

  return {
    rendering: createMockRendering('AccordionItem'),
    params: createMockParams(paramsOverride),
    fields: {
      data: {
        datasource: {
          question: textFieldJson("I've looked at other preschools in Massachusetts that have long waitlists. What if I want to enroll at a Massachusetts Bright Horizons center but space is not available?"),
          answer: richTextFieldJson(
            '<p>You can select up to 3 Bright Horizons child care locations to be registered at, including the center you are most interested in. By registering, you are confirming your strong interest in all 3 centers. We will add you to our wait list and you will be offered a space as soon as one becomes available. While waiting for a space to become available at your first choice location, many families will choose to enroll at their 2nd or 3rd choice temporarily until space becomes available at the center they are most interested in. In many centers, a child currently enrolled at a Bright Horizons location has priority over the general community so enrolling at another location will not only solve your care needs but will also give you additional priority in getting into your 1st preference. Our goal is to accommodate families as soon as space allows. During the entire process, we will keep in touch with you regarding your status.</p>'
          ),
          supportLink: linkFieldJson({
            href: '/en/workwear/service-faq',
            text: 'Service FAQ',
            linktype: 'internal',
          }),
        },
      },
    },
    ...remainingOverrides,
  };
};


export const createAccordionItemMock = createAccordionItemProps;
