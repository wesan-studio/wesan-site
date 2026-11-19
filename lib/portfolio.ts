import { getContent, productDivision, type ProductLink, type ProductPage } from './content';

/* The portfolio as the home page and the division pages draw it. Wesan itself is monochrome;
   each product keeps the one accent it uses in its own app and site (wesan/design-system), so a
   tile shows whose product it is before the name is read. A product without a brand colour yet
   stays in ink. */
const ACCENT: Record<string, string> = {
  meltir: '#0593c6',
  'levios-ai': '#2b4bff',
  dante: '#fa403f',
  'empire-inc': '#22c55e',
  'block-forge': '#7b9fee',
};

/* A picture each product made or its own app tile, for its focus panel. */
/* A 4:5 card picture per game for the studio rail, made from its own store frames, device captures
   or artwork (public/studio). */
const ART: Record<string, { src: string; alt: string }> = {
  'empire-inc': { src: '/studio/empire-inc-card.webp', alt: 'Empire Inc. home with hourly revenue and a portfolio of businesses' },
  'block-forge': { src: '/studio/block-forge-card.webp', alt: 'Block Forge: forge blocks, clear lines, a calm block puzzle' },
  bidbunch: { src: '/studio/bidbunch-card.webp', alt: 'BidBunch: bid, collect, win, with the pack of the month on screen' },
  'okey-101-arena': { src: '/studio/okey-101-arena-card.webp', alt: 'The Okey 101 Arena tiles on the game\u2019s blue felt' },
  'backgammon-arena': { src: '/studio/backgammon-arena-card.webp', alt: 'An open wooden backgammon board with a white and a black checker' },
};

const COVER: Record<string, { src: string; alt: string }> = {
  'levios-ai': { src: '/screens/levios-scene.webp', alt: 'A sofa with cream cushions on a woven rug beside a marble table, a post made in Levios AI' },
  meltir: { src: '/screens/meltir-sky.webp', alt: 'The Meltir shield on its sky blue app tile' },
};

export interface Screen { src: string; alt: string }

/* Real screens from each product's own build or store listing, phone-shaped, in the order a
   first-time visitor meets them. A product without one keeps its dither figure. */
const SCREENS: Record<string, Screen[]> = {
  meltir: [
    { src: '/screens/meltir-1.webp', alt: 'The Meltir drawer with the bot team: Team Lead, Concierge, Release, Developer, Reviewer, QA and Designer' },
    { src: '/screens/meltir-2.webp', alt: 'A Reviewer bot asking to approve and merge a pull request, with Deny and Allow buttons' },
    { src: '/screens/meltir-3.webp', alt: 'Tasks for today, tomorrow and later, with a new task being typed' },
    { src: '/screens/meltir-4.webp', alt: 'An interview report: what to say better, language notes and the conversation' },
    { src: '/screens/meltir-5.webp', alt: 'Meltir widgets on the iPhone home screen: talk, today’s events and tasks' },
  ],
  'levios-ai': [
    { src: '/screens/levios-ai-1.webp', alt: 'Adding a product photo of a sofa in Levios AI' },
    { src: '/screens/levios-ai-2.webp', alt: 'The scene set: previews of the sofa in workshop and home scenes' },
    { src: '/screens/levios-ai-3.webp', alt: 'A chat where a sofa photo was sent and a finished post came back' },
    { src: '/screens/levios-ai-4.webp', alt: 'A finished post with its caption and a Post button' },
  ],
  dante: [
    { src: '/screens/dante-1.webp', alt: 'Dante home with recovery, sleep, strain, steps, calories and water for the day' },
    { src: '/screens/dante-2.webp', alt: 'A day of training: warm-up, exercises and a Start Workout button' },
    { src: '/screens/dante-3.webp', alt: 'The worked muscles map for the week, front view' },
    { src: '/screens/dante-4.webp', alt: 'The run tracker on a 3D city map, ready to start' },
  ],
  'empire-inc': [
    { src: '/screens/empire-inc-1.webp', alt: 'Empire Inc. home with hourly revenue and a portfolio of businesses to upgrade' },
    { src: '/screens/empire-inc-2.webp', alt: 'A convenience store with its revenue, net profit and an Upgrade button' },
    { src: '/screens/empire-inc-3.webp', alt: 'The investments screen with portfolio value, markets and holdings' },
  ],
  'block-forge': [
    { src: '/screens/block-forge-1.webp', alt: 'Block Forge home with the Classic, Time and Daily modes' },
    { src: '/screens/block-forge-2.webp', alt: 'A Block Forge board mid-game, three pieces waiting below' },
    { src: '/screens/block-forge-3.webp', alt: 'The same board in the Arcade Neon look' },
    { src: '/screens/block-forge-4.webp', alt: 'A row and a column clearing at once for a combo' },
  ],
  bidbunch: [
    { src: '/screens/bidbunch-1.webp', alt: 'BidBunch home with the pack of the month and a Play button' },
    { src: '/screens/bidbunch-2.webp', alt: 'Choosing the world to play, Asgard with sixteen cards' },
    { src: '/screens/bidbunch-3.webp', alt: 'A live auction round with players bidding on the Odin card' },
    { src: '/screens/bidbunch-4.webp', alt: 'Round results with each player’s collection and total power' },
  ],
};

/* Every screen is stored 540 wide; store frames are 9:16, device captures are taller. Knowing the
   height up front keeps the row from shifting while the pictures load. */
const SCREEN_HEIGHT: Record<string, number> = { 'block-forge': 960, bidbunch: 960 };

/** A product's screens with their stored size, for its own page. */
export const screensFor = (slug: string): (Screen & { width: number; height: number })[] =>
  (SCREENS[slug] ?? []).map((s) => ({ ...s, width: 540, height: SCREEN_HEIGHT[slug] ?? 1174 }));

/* Desktop captures, stored 1600 x 1013, shown wide above the phones. */
const DESKTOP: Record<string, Screen[]> = {
  meltir: [
    { src: '/screens/meltir-desktop-1.webp', alt: 'Meltir on the Mac: a failed command in the terminal and Claude, in the next pane, finding the cause' },
    { src: '/screens/meltir-desktop-2.webp', alt: 'Two terminal panes side by side, tests on the left and a coding agent on the right' },
  ],
};

/** A product's desktop screens with their stored size. */
export const desktopFor = (slug: string): (Screen & { width: number; height: number })[] =>
  (DESKTOP[slug] ?? []).map((s) => ({ ...s, width: 1600, height: 1013 }));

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
  cover?: { src: string; alt: string };
  /** 4:5 card picture for the studio rail. */
  art?: { src: string; alt: string };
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
    cover: COVER[p.slug],
    art: ART[p.slug],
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
