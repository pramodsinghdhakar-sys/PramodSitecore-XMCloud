// @ts-nocheck
import type { DialogPopupLinkProps } from '@/components/DialogPopupLink/DialogPopupLink.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { linkFieldJson, textFieldJson, richTextFieldJson } from '@/mocks/fields';

export const createDialogPopupLinkProps = (
  overrides: Partial<DialogPopupLinkProps> = {}
): DialogPopupLinkProps => ({
  rendering: createMockRendering('DialogPopupLink'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        linkText: textFieldJson('View HACCP certificate'),
        destinationLink: linkFieldJson({
          href: '/en/workwear/haccp/certificate',
          text: 'View HACCP certificate',
          linktype: 'internal',
        }),
        dialogContentItem: {
          jsonValue: {
            id: '{12345678-1234-1234-1234-123456789012}',
            name: 'HACCP Certificate',
            displayName: 'HACCP Certificate',
            url: '/sitecore/content/CWS/Shared/Dialogs/HACCP-Certificate',
            fields: {
              content: richTextFieldJson(
                '<h2>HACCP Certificate</h2><p>Our workwear meets the highest standards of hygiene and safety in the food industry.</p><p>The HACCP (Hazard Analysis and Critical Control Points) system is an internationally recognized method for identifying and controlling food safety hazards.</p><ul><li>Certified production processes</li><li>Regular quality controls</li><li>Traceable material sourcing</li><li>Compliant with EU regulations</li></ul><p>Download our <a href="/en/downloads/haccp-certificate.pdf">full certificate (PDF)</a> for more information.</p>'
              ),
            },
          },
        },
        trackingEventName: textFieldJson('popup-haccp-certificate'),
      },
    },
  },
  ...overrides,
});
export const createDialogPopupLinkMock = createDialogPopupLinkProps;
