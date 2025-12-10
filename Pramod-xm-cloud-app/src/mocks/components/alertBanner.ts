// @ts-nocheck
import { createMockRendering } from '@/mocks/sitecore';
import { linkField, textField } from '@/mocks/fields';

export const createAlertBannerProps = () => ({
  rendering: createMockRendering('AlertBanner'),
  params: { mock_param: 'value' },
  externalFields: {
    mock_external_data: textField('External content mock'),
  },
  fields: {
    title: textField('Global release now live'),
    description: textField(
      'Deploy the new article starter to production and unlock the full component catalogue.'
    ),
    link: linkField({ href: '#', text: 'View release notes' }),
  },
});


export const createAlertBannerMock = createAlertBannerProps;
