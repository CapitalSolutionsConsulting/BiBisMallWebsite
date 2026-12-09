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
  // TODO: add phone, email and social links once the client confirms them
  phone: '',
  email: '',
  social: [] as { label: string; href: string }[],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=1644+Bank+Street+Ottawa+ON',
} as const;

export const NAV = [
  { href: '/shops-services/', label: 'Shops & services' },
  { href: '/lease-a-space/', label: 'Lease a space' },
  { href: '/the-project/', label: 'The project' },
  { href: '/contact/', label: 'Contact' },
] as const;

export const fullAddress = [SITE.address.street, `${SITE.address.city}, ${SITE.address.region}`, SITE.address.postalCode]
  .filter(Boolean)
  .join(', ');
