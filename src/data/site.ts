export const SITE = 'https://bestloyaltyprogramsoftware.com';
export const DOMAIN = 'bestloyaltyprogramsoftware.com';
export const NAME = 'The Pass';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: page slug («home» for «/»).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '') || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=bestloyaltyprogramsoftware.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/restaurant-marketing-ideas/', label: 'Ideas' },
  { href: '/cafe-marketing-ideas/', label: 'Café' },
  { href: '/how-to-start-a-restaurant-loyalty-program/', label: 'Loyalty' },
  { href: '/restaurant-email-marketing/', label: 'Email' },
  { href: '/coffee-shop-punch-card/', label: 'Punch card' },
];

// Each guide is a ticket on the rail. «table» and «time» are the ticket header (signature).
export const GUIDES = [
  { href: '/restaurant-marketing-ideas/', t: 'Restaurant marketing ideas', d: 'Ideas sorted by when you can fire them: tonight, this week, this month.', table: '01', time: '5:15 PM' },
  { href: '/restaurant-email-marketing/', t: 'Restaurant email marketing', d: 'Build the list with consent, then six emails worth sending.', table: '04', time: '6:05 PM' },
  { href: '/coffee-shop-punch-card/', t: 'Coffee shop punch card', d: 'How many punches, what reward and what to print on it.', table: '07', time: '6:40 PM' },
  { href: '/cafe-marketing-ideas/', t: 'Cafe marketing ideas', d: 'Ideas for the morning rush, the dead afternoon and the weekend.', table: '09', time: '7:10 PM' },
  { href: '/how-to-start-a-restaurant-loyalty-program/', t: 'How to start a restaurant loyalty program', d: 'Five tickets, in order, from the reward to the first regular.', table: '12', time: '7:42 PM' },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NAME,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: `hello@${DOMAIN}`,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NAME,
  url: `${SITE}/`,
  inLanguage: 'en-US',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
