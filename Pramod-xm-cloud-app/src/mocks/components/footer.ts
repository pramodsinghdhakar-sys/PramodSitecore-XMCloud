// @ts-nocheck
import type { FooterProps } from '@/components/Footer/Footer.props';
import { booleanField, imageFieldJson, linkFieldJson, textFieldJson } from '@/mocks/fields';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';

// Legacy types for backward compatibility
type ContactPerson = {
  name: string;
  email: string;
  phoneNumber?: string;
  roleLabel?: string;
};

type FooterLink = {
  text: string;
  href: string;
  openInNewWindow?: boolean;
};

type FooterLinkGroup = {
  groupTitle: string;
  primaryLinks: FooterLink[];
  childLinks?: FooterLink[];
};

type SocialLink = {
  href: string;
  icon?: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  accessibleLabel?: string;
  target?: string;
};

type FooterComponentProps = {
  contactLabel?: string;
  contactPhoneNumber?: string;
  contactEmail?: string;
  contactHours?: string;
  socialLinks?: SocialLink[];
  footerLinkColumns?: FooterLinkGroup[];
  pressContacts?: ContactPerson[];
  prContacts?: ContactPerson[];
  solutionArea?: string;
};

const CONTACT_DETAILS = {
  phone: '+49 211 875 398 420',
  email: 'healthcare@brighthorizons.com',
  hours: 'Mon–Fri, 08:00–17:00',
} as const;

const SOCIAL_LINKS_BASE: ReadonlyArray<SocialLink> = [
  {
    href: 'https://www.linkedin.com/company/brighthorizons/',
    icon: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/8/81/LinkedIn_icon.svg',
      alt: 'LinkedIn',
      width: 24,
      height: 24,
    },
    accessibleLabel: 'Follow BrightHorizons on LinkedIn',
    target: '_blank',
  },
  {
    href: 'https://www.instagram.com/BrightHorizons/',
    icon: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/a/a5/Instagram_icon.png',
      alt: 'Instagram',
      width: 24,
      height: 24,
    },
    accessibleLabel: 'Follow BrightHorizons on Instagram',
    target: '_blank',
  },
  {
    href: 'https://www.youtube.com/brighthorizons',
    icon: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg',
      alt: 'YouTube',
      width: 32,
      height: 22,
    },
    accessibleLabel: 'Watch BrightHorizons on YouTube',
    target: '_blank',
  },
];

const FOOTER_LINK_GROUPS_BASE: ReadonlyArray<FooterLinkGroup> = [
  {
    groupTitle: 'Customer service',
    primaryLinks: [
      { text: 'Laundry service', href: '/en/services/laundry' },
      { text: 'Smart lockers', href: '/en/services/smart-lockers' },
      { text: 'On-site consulting', href: '/en/contact' },
    ],
  },
  {
    groupTitle: 'Downloads',
    primaryLinks: [
      { text: 'Product catalog', href: '/en/downloads/product-catalog' },
      { text: 'Corporate brochures', href: '/en/downloads/brochures' },
    ],
    childLinks: [
      { text: 'Certificates', href: '/en/downloads/certificates' },
      { text: 'Brand assets', href: '/en/downloads/brand-assets', openInNewWindow: true },
    ],
  },
];

const PRESS_CONTACTS_BASE: ReadonlyArray<ContactPerson> = [
  {
    name: 'Anna Müller',
    email: 'mailto:anna.mueller@brighthorizons.com',
    phoneNumber: '+49 211 875 398 422',
    roleLabel: 'Press Officer',
  },
  {
    name: 'Christian Bauer',
    email: 'mailto:christian.bauer@brighthorizons.com',
    roleLabel: 'Communications Manager',
  },
];

const PR_CONTACTS_BASE: ReadonlyArray<ContactPerson> = [
  {
    name: 'PR Team',
    email: 'mailto:pr@brighthorizons.com',
  },
];

const cloneSocialLinks = (): SocialLink[] =>
  SOCIAL_LINKS_BASE.map((link) =>
    link.icon
      ? {
        ...link,
        icon: { ...link.icon },
      }
      : { ...link },
  );

const cloneFooterLinks = (links: ReadonlyArray<FooterLink>): FooterLink[] =>
  links.map((link) => ({ ...link }));

const cloneFooterLinkGroups = (): FooterLinkGroup[] =>
  FOOTER_LINK_GROUPS_BASE.map((group) => ({
    groupTitle: group.groupTitle,
    primaryLinks: cloneFooterLinks(group.primaryLinks),
    childLinks: group.childLinks ? cloneFooterLinks(group.childLinks) : undefined,
  }));

const cloneContacts = (contacts: ReadonlyArray<ContactPerson>): ContactPerson[] =>
  contacts.map((contact) => ({ ...contact }));

export const createFooterComponentProps = (
  overrides: Partial<FooterComponentProps> = {},
): FooterComponentProps => ({
  contactLabel: 'Contact',
  contactPhoneNumber: CONTACT_DETAILS.phone,
  contactEmail: CONTACT_DETAILS.email,
  contactHours: CONTACT_DETAILS.hours,
  socialLinks: cloneSocialLinks(),
  footerLinkColumns: cloneFooterLinkGroups(),
  pressContacts: cloneContacts(PRESS_CONTACTS_BASE),
  prContacts: cloneContacts(PR_CONTACTS_BASE),
  solutionArea: 'healthcare',
  ...overrides,
});

export const createFooterProps = (overrides: Partial<FooterProps> = {}): FooterProps => ({
  rendering: createMockRendering('Footer'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        contactLabel: textFieldJson('Contact'),
        pressContactsTitle: textFieldJson('Press Contact:'),
        prContactsTitle: textFieldJson('PR Agency:'),
        contactPhoneNumber: textFieldJson(CONTACT_DETAILS.phone),
        contactEmail: textFieldJson(CONTACT_DETAILS.email),
        contactHours: textFieldJson(CONTACT_DETAILS.hours),
        socialLinks: {
          targetItems: cloneSocialLinks().map((link) => {
            const icon = link.icon!;

            return {
              destination: linkFieldJson({
                href: link.href,
                text: icon.alt,
                target: link.target,
              }),
              icon: imageFieldJson({
                src: icon.src,
                alt: icon.alt,
                width: icon.width ?? 24,
                height: icon.height ?? 24,
              }),
              accessibleLabel: link.accessibleLabel
                ? textFieldJson(link.accessibleLabel)
                : undefined,
            };
          }),
        },
        footerLinkColumns: {
          targetItems: cloneFooterLinkGroups().map((group) => ({
            groupTitle: textFieldJson(group.groupTitle),
            primaryLinks: {
              targetItems: group.primaryLinks.map((link) => ({
                linkText: textFieldJson(link.text),
                linkTarget: linkFieldJson({
                  href: link.href,
                  text: link.text,
                  target: link.openInNewWindow ? '_blank' : undefined,
                }),
                openInNewWindow: {
                  jsonValue: booleanField(Boolean(link.openInNewWindow)),
                },
              })),
            },
            childLinks: {
              targetItems: (group.childLinks ?? []).map((link) => ({
                linkText: textFieldJson(link.text),
                linkTarget: linkFieldJson({
                  href: link.href,
                  text: link.text,
                  target: link.openInNewWindow ? '_blank' : undefined,
                }),
                openInNewWindow: {
                  jsonValue: booleanField(Boolean(link.openInNewWindow)),
                },
              })),
            },
          })),
        },
        pressContacts: {
          targetItems: cloneContacts(PRESS_CONTACTS_BASE).map((contact) => ({
            name: textFieldJson(contact.name),
            email: linkFieldJson({
              href: contact.email,
              text: contact.email.replace(/^mailto:/, ''),
            }),
            phoneNumber: contact.phoneNumber ? textFieldJson(contact.phoneNumber) : undefined,
            roleLabel: contact.roleLabel ? textFieldJson(contact.roleLabel) : undefined,
          })),
        },
        prContacts: {
          targetItems: cloneContacts(PR_CONTACTS_BASE).map((contact) => ({
            name: textFieldJson(contact.name),
            email: linkFieldJson({
              href: contact.email,
              text: contact.email.replace(/^mailto:/, ''),
            }),
            phoneNumber: contact.phoneNumber ? textFieldJson(contact.phoneNumber) : undefined,
            roleLabel: contact.roleLabel ? textFieldJson(contact.roleLabel) : undefined,
          })),
        },
      },
    },
  },
  ...overrides,
});

export const createFooterMock = createFooterProps;
