import { SITE } from './site';

/** JSON-LD for the centre itself. Hours and geo are added once confirmed. */
export function shoppingCenterLd(site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ShoppingCenter',
    '@id': new URL('/#organization', site).href,
    name: SITE.name,
    slogan: SITE.tagline.join(' '),
    description: SITE.description,
    url: site.href,
    image: new URL('/og.jpg', site).href,
    logo: new URL('/favicon.svg', site).href,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.city,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
      ...(SITE.address.postalCode ? { postalCode: SITE.address.postalCode } : {}),
    },
    ...(SITE.phone ? { telephone: SITE.phone } : {}),
    ...(SITE.email ? { email: SITE.email } : {}),
    hasMap: SITE.mapsUrl,
    ...(SITE.geo ? { geo: { '@type': 'GeoCoordinates', ...SITE.geo } } : {}),
    ...(SITE.hours.length
      ? { openingHoursSpecification: SITE.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', ...h })) }
      : {}),
    ...(SITE.social.length ? { sameAs: SITE.social.map((s) => s.href) } : {}),
  };
}

export function breadcrumbLd(site: URL, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: new URL(item.path, site).href,
    })),
  };
}
