// @ts-nocheck
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { linkField, textField } from '@/mocks/fields';

export const createSubscriptionBannerProps = () => ({
  rendering: createMockRendering('SubscriptionBanner'),
  params: createMockParams({}),
  fields: {
    titleRequired: textField('Subscribe for XM Cloud updates'),
    descriptionOptional: textField(
      'Stay current on new accelerator components, governance patterns, and content modeling tips.'
    ),
    buttonLink: linkField({ href: '#', text: 'Subscribe' }),
    emailPlaceholder: textField('name@company.com'),
    emailErrorMessage: textField('Enter a valid business email address.'),
    thankYouMessage: textField('Thanks! We will send insights soon.'),
  },
});


export const createSubscriptionBannerMock = createSubscriptionBannerProps;
