// Single source of truth. Every fact here comes from HM Haulaway's own channels; see README notes in final handoff.
export const biz = {
  name: 'HM Haulaway Services',
  legalName: 'HM Haulaway Services LLC',
  owner: 'Gabe Garduno',
  tagline: 'Giving you your space back',
  phoneDisplay: '702-420-4488',
  phoneE164: '+17024204488',
  tel: 'tel:+17024204488',
  sms: 'sms:+17024204488',
  smsPhoto: 'sms:+17024204488?&body=Hi%20Gabe%2C%20here%20are%20photos%20of%20what%20I%20need%20hauled%20away.%20My%20zip%20code%20is%20',
  email: 'hm.haulaway.services@hotmail.com',
  url: 'https://hmhaulaway.com',
  // shortcut: share previews load the image from the public demo until the domain points here; switch to url at launch.
  previewUrl: 'https://site-plum-beta-92.vercel.app',
  instagram: 'https://www.instagram.com/hmhaulawayservices/',
  nextdoor: 'https://nextdoor.com/pages/hm-haul-away-services-las-vegas-nv/',
  googleMaps: 'https://maps.google.com/?cid=14583084216961793650',
  googleRating: '5.0',
  googleReviewCount: 134,
  igFollowers: 760,
  igPosts: 212,
  gaId: 'G-1HGWXKELBD',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d412868.16168399074!2d-115.10722854999999!3d36.056113499999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa3052b9261c93dbd%3A0xca6185d4b19cfe72!2sHM%20Haulaway%20Services!5e0!3m2!1sen!2sus!4v1755291300968!5m2!1sen!2sus',
  hoursText: 'Open 7 days: Mon-Fri 7 AM to 7 PM, Sat 9 AM to 7 PM, Sun 8 AM to 7 PM',
  payments: ['Cash', 'Visa', 'Mastercard', 'Discover', 'American Express', 'Zelle', 'Cash App', 'Venmo'],
  areas: ['Las Vegas', 'Summerlin', 'Henderson', 'North Las Vegas', 'Spring Valley', 'Enterprise', 'Paradise', 'Sunrise Manor', 'Whitney', 'Centennial Hills', 'Boulder City'],
};

// Trailer load sizes for the load graphic. "Full" is one dump trailer. Prices are not published.
export const loads = [
  { id: 'min', label: 'Minimum', fill: 0.06, volume: 'Small load or single item', items: 1 },
  { id: '1-8', label: '1/8 load', fill: 0.125, volume: 'Small load or one large item', items: 1 },
  { id: '1-4', label: '1/4 load', fill: 0.25, volume: 'About 4 cubic yards, 2 large items', items: 2 },
  { id: '3-8', label: '3/8 load', fill: 0.375, volume: 'About 5.5 cubic yards, 3 large items', items: 3 },
  { id: '1-2', label: '1/2 load', fill: 0.5, volume: 'About 7.5 cubic yards, 4 large items', items: 4 },
  { id: '5-8', label: '5/8 load', fill: 0.625, volume: 'About 9.5 cubic yards, 5 large items', items: 5 },
  { id: '3-4', label: '3/4 load', fill: 0.75, volume: 'About 11 cubic yards, 6 large items', items: 6 },
  { id: 'full', label: 'Full trailer', fill: 1, volume: 'About 15 cubic yards, 8 large items', items: 8 },
];

export const reviews = [
  { name: 'Vince', text: 'We needed our garage cleared out ASAP. Time just ran away from us and we called everyone. Gabe responded quickly and gave us a fair price. Thank you!' },
  { name: 'Anthony', text: "We needed our shed demo'd and taken away. We also asked for an odd request: we need someone to clear our landscape and take that away too. Gabe was ready and willing. Will use again." },
  { name: 'Jennifer', text: "I sent Gabe about 10 pictures of my grandma's house we had to clean out, he gave us a price and when he got here, the price stayed the same. The price was fair and he cleaned up better than expected." },
];

// Real jobs, from HM Haulaway's Instagram and Nextdoor posts.
export const jobs = [
  { title: 'Gaming machines destroyed, with paperwork', place: 'Las Vegas', source: 'Nextdoor', text: 'A repeat commercial customer called a second time to haul away gaming machines that never made it out of production, plus pallets of parts and large shipping crates that had to be destroyed. HM Haulaway provided a Certificate of Destruction when it was done.' },
  { title: 'Old store displays at TJ Maxx', place: 'Town Square', source: 'Nextdoor', text: 'Called out to remove old store displays and get them out of the way.' },
  { title: 'Project debris for a repeat customer', place: 'Red Rock Country Club, Summerlin', source: 'Instagram', text: 'Junk and debris were piling up from a project at the house. He called, and it was taken care of.' },
  { title: 'A whole load of cardboard', place: 'Las Vegas Valley', source: 'Instagram', text: 'All cardboard. It is lightweight, but it adds up fast and takes more trailer space than you would think, which is why load size matters.' },
  { title: 'Backyard cleared of old furniture', place: 'Las Vegas Valley', source: 'Nextdoor', text: 'A backyard packed with couches, tables and miscellaneous items, removed and left ready to use again.' },
  { title: 'Dumpster drop-off and two dump runs', place: 'Las Vegas Valley', source: 'Instagram', text: 'Dropped off a dumpster rental in the morning, dumped the other trailer, then went back that afternoon to pick up the rental and dump that too.' },
];

export type Service = {
  slug: string; name: string; short: string; metaTitle: string; metaDescription: string;
  answer: string; // 40-60 word direct answer, first paragraph on the page
  includes: string[]; photoTips: string[]; priceNote: string;
  faqs: { q: string; a: string }[]; related: string[]; commercial?: boolean;
};
