import { getContent, productDivision, type ProductLink, type ProductPage } from './content';

/* The portfolio as the home page and the division pages draw it. Wesan itself is monochrome;
   each product keeps the one accent it uses in its own app and site (wesan/design-system), so a
   tile shows whose product it is before the name is read. A product without a brand colour yet
   stays in ink. */
const ACCENT: Record<string, string> = {
  meltir: '#0593c6',
  'levios-ai': '#2b4bff',
  levios: '#2b4bff',
  dante: '#fa403f',
  friday: '#4d9375',
  'empire-inc': '#22c55e',
  'block-forge': '#7b9fee',
};

/* Real captures of each app (store screenshots or the app's own screens), for the screens wall,
   and a picture the product made, for its focus panel. */
const SCREEN: Record<string, string> = {
  'levios-ai': '/screens/levios-ai.webp',
  dante: '/screens/dante.webp',
  'empire-inc': '/screens/empire-inc.webp',
  'block-forge': '/screens/block-forge.webp',
  bidbunch: '/screens/bidbunch.webp',
  'okey-101-arena': '/screens/okey-101-arena.webp',
  'backgammon-arena': '/screens/backgammon-arena.webp',
};
const COVER: Record<string, { src: string; alt: string }> = {
  'levios-ai': { src: '/screens/levios-scene.webp', alt: 'A sofa with cream cushions on a woven rug beside a marble table, a post made in Levios AI' },
  meltir: { src: '/screens/meltir-sky.webp', alt: 'The Meltir shield on its sky blue app tile' },
};

export type Status = 'live' | 'soon' | 'building';

export interface PortfolioItem {
  slug: string;
  name: string;
  line: string;
  href: string;
  division: 'software' | 'studio';
  status: Status;
  statusLabel: string;
  accent?: string;
  icon?: string;
  screen?: string;
  cover?: { src: string; alt: string };
  /** Store and site links, in the order a visitor wants them. */
  links: ProductLink[];
  focus: boolean;
}

const STATUS: Record<string, Status> = { LIVE: 'live', 'IN REVIEW': 'soon', 'COMING SOON': 'soon' };
const LABEL: Record<Status, string> = { live: 'Live', soon: 'Coming soon', building: 'In development' };
const LINK_ORDER: ProductLink['kind'][] = ['appstore', 'play', 'web', 'instagram'];

function toItem(p: ProductPage, focusSlugs: Set<string>): PortfolioItem {
  const division = productDivision(p);
  const status = STATUS[p.status] ?? 'building';
  return {
    slug: p.slug,
    name: p.name,
    line: p.meta,
    href: `/${division}/${p.slug}`,
    division,
    status,
    statusLabel: p.status === 'IN REVIEW' ? 'In review' : LABEL[status],
    accent: ACCENT[p.slug],
    icon: p.icon,
    screen: SCREEN[p.slug],
    cover: COVER[p.slug],
    links: [...(p.links ?? [])].sort((a, b) => LINK_ORDER.indexOf(a.kind) - LINK_ORDER.indexOf(b.kind)),
    focus: focusSlugs.has(p.slug),
  };
}

const RANK: Record<Status, number> = { live: 0, soon: 1, building: 2 };

/** Every product, live first, then coming soon, then in development; content order inside each. */
export async function getPortfolio(): Promise<PortfolioItem[]> {
  const content = await getContent();
  const software = (content.pages.software as unknown as { products: { slug?: string; focus?: boolean }[] }).products;
  const focus = new Set(software.filter((p) => p.focus && p.slug).map((p) => p.slug!));
  const items = content.collections.products.map((p) => toItem(p, focus));
  return items
    .map((item, i) => ({ item, i }))
    .sort((a, b) => RANK[a.item.status] - RANK[b.item.status] || a.i - b.i)
    .map(({ item }) => item);
}
