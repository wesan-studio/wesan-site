import { getNewsItems, getProducts, productDivision, type ProductPage } from './content';
import { getAllResearchMeta } from './research';

export interface MapEntry { path: string; name: string; note: string }
export interface MapGroup { name: string; entries: MapEntry[] }

/* The pages that stand on their own, with the line the sitemap page shows. Products, releases and research
   notes come from their collections, so a new one is listed without editing this file; hidden routes are
   already gone from those collections (lib/content.ts). */
const COMPANY: MapEntry[] = [
  { path: '/', name: 'Home', note: 'The front door' },
  { path: '/about', name: 'About', note: 'The founder, the story, the structure' },
  { path: '/mission', name: 'Mission', note: 'What we mean by "the next century"' },
  { path: '/now', name: 'Now', note: 'What is happening this month' },
  { path: '/divisions', name: 'Divisions', note: 'Software and Studio side by side' },
  { path: '/careers', name: 'Careers', note: 'Not hiring yet; introduce yourself' },
  { path: '/contact', name: 'Contact', note: 'General, press, partners and security' },
];

const REPORTING: MapEntry[] = [
  { path: '/newsroom', name: 'Newsroom', note: 'Every release, newest first' },
  { path: '/reports', name: 'Field reports', note: 'Annual, every April' },
  { path: '/calendar', name: 'Calendar', note: 'Public dates, announced in advance' },
  { path: '/investors', name: 'Investors', note: 'How the work is funded' },
  { path: '/research', name: 'Research', note: 'Working notes, dated, with sources' },
];

const PAPERWORK: MapEntry[] = [
  { path: '/press', name: 'Press kit', note: 'Logos, colours, type, boilerplate, fast facts' },
  { path: '/trust', name: 'Trust & security', note: 'What is true today and what comes next' },
  { path: '/legal', name: 'Legal', note: 'Privacy, terms, cookies, trademarks' },
  { path: '/sitemap', name: 'Sitemap', note: 'This page' },
];

const productEntry = (p: ProductPage): MapEntry => ({
  path: `/${productDivision(p)}/${p.slug}`,
  name: p.name,
  note: p.title.replace(/\s*\n\s*/g, ' ').replace(/\.$/, ''),
});

/** Every public page, grouped the way the menu groups them. */
export async function siteMap(): Promise<MapGroup[]> {
  const [products, news, research] = await Promise.all([getProducts(), getNewsItems(), getAllResearchMeta()]);
  const of = (division: 'software' | 'studio') => products.filter((p) => productDivision(p) === division).map(productEntry);
  return [
    { name: 'Company', entries: COMPANY },
    { name: 'Software', entries: [{ path: '/software', name: 'Software', note: 'The apps and tools' }, ...of('software')] },
    { name: 'Studio', entries: [{ path: '/studio', name: 'Studio', note: 'The mobile games' }, ...of('studio')] },
    { name: 'News and reporting', entries: REPORTING },
    { name: 'Releases', entries: news.map((n) => ({ path: `/newsroom/${n.slug}`, name: n.what.replace(/\.$/, ''), note: n.date })) },
    { name: 'Research notes', entries: research.map((r) => ({ path: `/research/${r.slug}`, name: r.title, note: r.date })) },
    { name: 'Paperwork', entries: PAPERWORK },
  ];
}
