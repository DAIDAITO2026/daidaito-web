/**
 * Organisation identity. Single source of truth for the public website.
 * In Phase 2 this mirrors the `organisation_settings` row in Supabase.
 * Verified against the CAC certificate and status report (2 July 2026).
 */
export const site = {
  legalName: 'DAIDAITO DEVELOPMENT FOUNDATION',
  shortName: 'DAIDAITO',
  displayName: 'DAIDAITO Development Foundation',
  cacItNumber: '9649936',
  registeredOn: '2026-07-02',
  registeredOnLabel: '2 July 2026',
  motto: ['Equity', 'Fairness', 'Justice'] as const,
  purpose:
    'To expand access to learning and support stronger communities through accessible, community-rooted education and practical collaborations.',
  address: {
    street: 'No. 106, Ramin Gemu Street',
    area: 'Tudun Murtala',
    lga: 'Nassarawa LGA',
    state: 'Kano State',
    country: 'Nigeria',
  },
  email: 'info@daidaitodev.org',
  phone: '+234 903 784 5101',
  phoneHref: 'tel:+2349037845101',
  url: 'https://daidaitodev.org',
  communities: ['Tudun Murtala', 'Rimin Kebe'],
  academy: {
    name: 'DAIDAITO Development Academy',
    regulator: 'Kano State Private and Voluntary Institutions Board',
    certificate: 'KPVIB-3625',
  },
} as const;

export const addressLines = [
  site.address.street,
  `${site.address.area}, ${site.address.lga}`,
  `${site.address.state}, ${site.address.country}`,
];

export interface NavItem {
  label: string;
  href: string;
}

export const primaryNav: NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Programmes', href: '/programmes' },
  { label: 'Academy', href: '/academy' },
  { label: 'D-IFEG', href: '/d-ifeg' },
  { label: 'Partners', href: '/partners' },
  { label: 'Impact', href: '/impact' },
  { label: 'News', href: '/news' },
  { label: 'Contact', href: '/contact' },
];

export const footerNav: NavItem[] = [
  { label: 'Work with us', href: '/work-with-us' },
  { label: 'Publications and resources', href: '/resources' },
  { label: 'Privacy notice', href: '/privacy' },
  { label: 'Safeguarding', href: '/safeguarding' },
];
