import type { APIRoute } from 'astro';
import { biz } from '../data/business';
import { services } from '../data/services';
import { lastUpdated } from '../data/schema';

export const GET: APIRoute = () => {
  const body = `# ${biz.name}

> Family-owned junk removal, cleanouts, small to medium demolition and dumpster rental across Las Vegas, Henderson and the Las Vegas Valley. Owner: ${biz.owner}. Call or text photos to ${biz.phoneDisplay} for a free quote.

Last updated ${lastUpdated.label}.

## Key facts

- Legal name: ${biz.legalName}, licensed and insured, family-owned
- Phone and text: ${biz.phoneDisplay}
- Email: ${biz.email}
- Service area: ${biz.areas.join(', ')}
- Hours: ${biz.hoursText}
- Google rating: ${biz.googleRating} from ${biz.googleReviewCount} reviews (${biz.googleMaps})
- Payments: ${biz.payments.join(', ')}
- How quotes work: call, or text photos of everything going, your zip code and when you need it gone. The quote is free with no obligation. If the items match your pictures, the quote should not change. Contact before 10 AM and same-day service is usually possible.

### Quotes

- Prices are not published. Call or text ${biz.phoneDisplay} for a free quote.
- Labor, dump fees, mileage and clean-up are included in every quote.
- Cleanouts and construction debris are quoted on site, based on volume and labor.
- Items that are not waste are donated or recycled.
- Dumpster rentals are driveway-safe 15-yard dumpsters, out for 1 to 3 days.
- Load size guide: ${biz.url}/load-size/

## Services

${services.map((item) => `- [${item.name}](${biz.url}/services/${item.slug}/): ${item.short}`).join('\n')}

## Pages

- [Home](${biz.url}/)
- [Services](${biz.url}/services/)
- [Estimate your load size](${biz.url}/load-size/)
- [Recent jobs](${biz.url}/jobs/)
- [Service area](${biz.url}/service-areas/)
- [Junk removal in Henderson](${biz.url}/service-areas/henderson/)
- [Bulk trash pickup in Las Vegas: the rules, and when to call a hauler](${biz.url}/bulk-trash-pickup-las-vegas/)
- [FAQ](${biz.url}/faq/)
- [About](${biz.url}/about/)
- [Contact](${biz.url}/contact/)
- [Sitemap](${biz.url}/sitemap-index.xml)
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
