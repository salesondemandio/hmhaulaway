import { biz } from './business';
import { services } from './services';

// Bump this, and the visible "Last updated" lines that read it, whenever pricing or FAQ content changes.
export const lastUpdated = { iso: '2026-12-31', label: 'December 2026' };

const abs = (path: string) => `${biz.url}${path}`;
const businessId = abs('/#business');
const websiteId = abs('/#website');
const ownerId = abs('/#owner');
const catalogId = abs('/#services');
const serviceId = (path: string) => `${abs(path)}#service`;
const areaServed = biz.areas.map((name) => ({ '@type': 'Place', name: `${name}, NV` }));
const reference = (id: string) => ({ '@id': id });

// aggregateRating and review intentionally omitted: Google treats self-served LocalBusiness review markup as ineligible.
// No streetAddress: this is a service-area business, so the address stays at city level.
const business = {
  '@type': 'HomeAndConstructionBusiness', '@id': businessId,
  name: biz.name, alternateName: 'HM Haulaway', legalName: biz.legalName, url: `${biz.url}/`, telephone: biz.phoneE164, email: biz.email,
  logo: abs('/favicon.png'), image: abs('/og-trailer.jpg'), slogan: biz.tagline, employee: reference(ownerId),
  description: 'Family-owned junk removal, cleanouts, small to medium demolition and dumpster rentals across the Las Vegas Valley. Call or text for a free quote.',
  address: { '@type': 'PostalAddress', addressLocality: 'Las Vegas', addressRegion: 'NV', addressCountry: 'US' },
  areaServed, hasMap: biz.googleMaps, sameAs: [biz.instagram, biz.nextdoor],
  currenciesAccepted: 'USD', paymentAccepted: biz.payments.join(', '),
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '19:00' }, { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '09:00', closes: '19:00' }, { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '08:00', closes: '19:00' }],
  hasOfferCatalog: reference(catalogId),
};

const website = { '@type': 'WebSite', '@id': websiteId, url: `${biz.url}/`, name: 'HM Haulaway', alternateName: biz.name, publisher: reference(businessId), inLanguage: 'en-US' };

const owner = { '@type': 'Person', '@id': ownerId, name: biz.owner, jobTitle: 'Owner', url: abs('/about/'), worksFor: reference(businessId) };

const catalog = {
  '@type': 'OfferCatalog', '@id': catalogId, name: 'HM Haulaway services',
  itemListElement: services.map((item) => {
    const path = `/services/${item.slug}/`;
    return { '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': serviceId(path), name: item.name, url: abs(path) } };
  }),
};

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList', '@id': `${abs(items[items.length - 1].path)}#breadcrumb`,
  itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: abs(item.path) })),
});

export const faqPage = (faqs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })),
});

export const service = (name: string, description: string, path: string) => ({
  '@type': 'Service', '@id': serviceId(path), name, description, url: abs(path), serviceType: name, provider: reference(businessId), areaServed,
});

export const servicesOverview = () => ({
  '@type': 'Service', '@id': serviceId('/services/'), name: 'Junk removal and cleanout services in Las Vegas', url: abs('/services/'),
  serviceType: 'Junk removal', provider: reference(businessId), areaServed, hasOfferCatalog: reference(catalogId),
});

type Node = Record<string, unknown>;

// One connected @graph per page. A visible FAQ makes the page node itself an FAQPage rather than a second page.
// The home page is the exception: it is about the business, so its FAQ is a separate node.
export const pageGraph = ({ path, title, description, nodes = [], dateModified, authored = false }: {
  path: string; title: string; description: string; nodes?: object[]; dateModified?: string; authored?: boolean;
}) => {
  const list = nodes as Node[];
  const faq = list.find((node) => node['@type'] === 'FAQPage');
  const crumb = list.find((node) => node['@type'] === 'BreadcrumbList');
  const svc = list.find((node) => node['@type'] === 'Service');
  const home = path === '/';
  const pageId = `${abs(path)}#webpage`;
  const page = {
    '@type': faq && !home ? 'FAQPage' : 'WebPage', '@id': pageId, url: abs(path), name: title, description,
    isPartOf: reference(websiteId), about: reference(svc ? (svc['@id'] as string) : businessId), inLanguage: 'en-US',
    breadcrumb: crumb && reference(crumb['@id'] as string), mainEntity: home ? reference(businessId) : faq?.mainEntity, dateModified,
    author: authored ? reference(ownerId) : undefined,
  };
  const homeFaq = home && faq ? [{ ...faq, '@id': abs('/#faq'), isPartOf: reference(pageId) }] : [];
  return { '@context': 'https://schema.org', '@graph': [website, business, owner, catalog, page, ...homeFaq, ...list.filter((node) => node !== faq)] };
};
