/** Business facts used across the site and in structured data. Edit here, not in pages. */
export const SITE = {
  name: "Bibi's Mall",
  tagline: ['Goodness.', 'Blessings.', 'Community.'],
  description:
    "Bibi's Mall is a neighbourhood shopping and services centre under construction at 1644 Bank Street, Ottawa, with a soft opening planned for spring 2027.",
  opening: 'spring 2027',
  address: {
    street: '1644 Bank Street',
    city: 'Ottawa',
    region: 'ON',
    regionName: 'Ontario',
    country: 'CA',
    // TODO: confirm postal code with the client
    postalCode: '',
  },
  // PLACEHOLDER: sample phone and email for the client preview. Replace with confirmed details.
  phone: '613-555-0142',
  email: 'hello@bibismall.ca',
  social: [] as { label: string; href: string }[],
  // TODO: add once confirmed (map pin of the entrance, and hours before opening). Both go into the JSON-LD.
  geo: null as { latitude: number; longitude: number } | null,
  /** schema.org openingHoursSpecification entries, e.g. { dayOfWeek: ['Monday'], opens: '09:00', closes: '21:00' } */
  hours: [] as { dayOfWeek: string[]; opens: string; closes: string }[],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=1644+Bank+Street+Ottawa+ON',
} as const;

/**
 * PLACEHOLDER: while true, every page shows a one-line note that names, prices, events and dates are samples.
 * Set to false (and replace the sample content) before this goes live.
 */
export const SAMPLE_CONTENT = true;

/** PLACEHOLDER leasing contact and terms, for the client preview. */
export const LEASING = {
  contact: {
    name: 'Amira Haddad',
    role: 'Leasing manager',
    phone: '613-555-0187',
    email: 'leasing@bibismall.ca',
  },
  smallUnitRent: 'From $650 a month',
  smallUnitRentNote: 'Gross rent for small units, depending on size and location',
  largeSpaceRent: 'From $26 per sq ft a year',
  largeSpaceRentNote: 'Net rent for larger suites, plus shared operating costs',
  included: ['Heat, hydro and water', 'Shared Wi-Fi', 'Shared washrooms', 'Common-area cleaning and security', 'A listing on the mall directory sign'],
  term: 'Two years minimum, with an option to renew',
  deposit: 'First and last month’s rent',
  possession: 'Fit-out from March 2027, ahead of the May 2027 soft opening',
  offer: {
    deadline: 'March 31, 2027',
    summary: 'Founding tenants who sign by March 31, 2027 get their first two months rent-free and their name on the Bank Street sign.',
  },
} as const;

export const NAV = [
  { href: '/shops-services/', label: 'Shops & services' },
  { href: '/the-project/', label: 'The project' },
  { href: '/news-events/', label: 'News & events' },
  { href: '/contact/', label: 'Contact' },
] as const;

/** The leasing page gets its own button in the header, so it is not in NAV. */
export const LEASE_LINK = { href: '/lease-a-space/', label: 'Lease a space' } as const;

/** Display a phone number as a tel: link target. */
export const tel = (phone: string) => `tel:+1${phone.replace(/\D/g, '')}`;

export const fullAddress = [SITE.address.street, `${SITE.address.city}, ${SITE.address.region}`, SITE.address.postalCode]
  .filter(Boolean)
  .join(', ');
