// @ts-nocheck
import type { WysiwygTableProps } from '@/components/WysiwygTable/WysiwygTable.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { richTextFieldJson, textFieldJson, booleanField } from '@/mocks/fields';

const sampleTableHtml = `
<h2>Voordelen van deze systemen</h2>
<table>
  <tbody>
    <tr>
      <td>
        <div class="align-left embedded-entity">
          <img loading="lazy" width="100" height="96" alt="Check" src="/images/check-yellow.png" />
        </div>
        <p><strong>Higher manageability thanks to data: </strong>make decisions at the right time&nbsp;</p>
      </td>
      <td>
        <div class="align-left embedded-entity">
          <img loading="lazy" width="100" height="96" alt="Check" src="/images/check-yellow.png" />
        </div>
        <p><strong>Lower costs, higher productivity through automation</strong>: no time wasted searching for clothes&nbsp;</p>
      </td>
    </tr>
    <tr>
      <td>
        <div class="align-left embedded-entity">
          <img loading="lazy" width="100" height="96" alt="Check" src="/images/check-yellow.png" />
        </div>
        <p><strong>Real-time data: </strong>you can take immediate action &nbsp;</p>
      </td>
      <td>
        <div class="align-left embedded-entity">
          <img loading="lazy" width="100" height="96" alt="Check" src="/images/check-yellow.png" />
        </div>
        <p><strong>Convenient credit system from BrightHorizons:</strong> so an employee can never have more clothes than allowed</p>
      </td>
    </tr>
    <tr>
      <td>
        <div class="align-left embedded-entity">
          <img loading="lazy" width="100" height="96" alt="Check" src="/images/check-yellow.png" />
        </div>
        <p><strong>Optimising your stock: </strong>never too big, dormant stock, never clothing shortage</p>
      </td>
      <td>
        <div class="align-left embedded-entity">
          <img loading="lazy" width="100" height="96" alt="Check" src="/images/check-yellow.png" />
        </div>
        <p><strong>Link an employee to a profile :</strong> so that the employee can only take out the clothing package intended for them</p>
      </td>
    </tr>
    <tr>
      <td>
        <div class="align-left embedded-entity">
          <img loading="lazy" width="100" height="96" alt="Check" src="/images/check-yellow.png" />
        </div>
        <p><strong>Limited risk of theft and loss</strong></p>
      </td>
      <td>
        <div class="align-left embedded-entity">
          <img loading="lazy" width="100" height="96" alt="Check" src="/images/check-yellow.png" />
        </div>
        <p><strong>Proof of each delivery and collection</strong></p>
      </td>
    </tr>
  </tbody>
</table>
`.trim();

const complexTableHtml = `
<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>SmartLocker Basic</th>
      <th>SmartLocker Plus</th>
      <th>SmartLocker Enterprise</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Number of lockers</strong></td>
      <td>Up to 20</td>
      <td>Up to 50</td>
      <td>Unlimited</td>
    </tr>
    <tr>
      <td><strong>RFID tracking</strong></td>
      <td>Yes</td>
      <td>Yes</td>
      <td>Yes</td>
    </tr>
    <tr>
      <td><strong>Mobile app access</strong></td>
      <td>No</td>
      <td>Yes</td>
      <td>Yes</td>
    </tr>
    <tr>
      <td><strong>Real-time analytics</strong></td>
      <td>Basic reports</td>
      <td>Advanced reports</td>
      <td>Custom dashboards</td>
    </tr>
    <tr>
      <td><strong>Integration support</strong></td>
      <td>Standard API</td>
      <td>Standard API</td>
      <td>Custom API + ERP integration</td>
    </tr>
    <tr>
      <td><strong>Support level</strong></td>
      <td>Email (48h response)</td>
      <td>Phone + Email (24h)</td>
      <td>Dedicated account manager</td>
    </tr>
  </tbody>
</table>
`.trim();

export const createWysiwygTableProps = (
  overrides: Partial<WysiwygTableProps> = {}
): WysiwygTableProps => ({
  rendering: createMockRendering('WysiwygTable'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        tableContent: richTextFieldJson(sampleTableHtml),
        caption: textFieldJson(''),
        stickyHeader: {
          jsonValue: booleanField(false),
        },
      },
    },
  },
  ...overrides,
});

export const createWysiwygTableMock = createWysiwygTableProps;

export const createComplexWysiwygTableProps = (): WysiwygTableProps => ({
  rendering: createMockRendering('WysiwygTable'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        tableContent: richTextFieldJson(complexTableHtml),
        caption: textFieldJson('Compare SmartLocker packages to find the best fit for your business'),
        stickyHeader: {
          jsonValue: booleanField(true),
        },
      },
    },
  },
});
