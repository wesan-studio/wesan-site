/* The posts: one photographic texture per page opening, the way each post of the Instagram grid has its
   own. Files are made by scripts/textures.ts. The number and label go in the post's top left corner. */

export type Texture = 'dunes' | 'contours' | 'smoke' | 'silk' | 'ink' | 'clouds-moon' | 'water' | 'metal';

/** The bio line of the Instagram profile, set in the bottom right corner of a post. */
export const BIO = 'Practical AI · Useful software';

interface PagePost { texture: Texture; label: string }

/* By first path segment, in the order of the sitemap; neighbours never share a texture. */
const PAGES: [string, PagePost][] = [
  ['software', { texture: 'silk', label: 'Software' }],
  ['studio', { texture: 'smoke', label: 'Studio' }],
  ['divisions', { texture: 'dunes', label: 'Divisions' }],
  ['about', { texture: 'contours', label: 'About' }],
  ['mission', { texture: 'clouds-moon', label: 'Mission' }],
  ['now', { texture: 'ink', label: 'Now' }],
  ['careers', { texture: 'water', label: 'Careers' }],
  ['newsroom', { texture: 'smoke', label: 'Newsroom' }],
  ['research', { texture: 'clouds-moon', label: 'Research' }],
  ['reports', { texture: 'dunes', label: 'Reports' }],
  ['calendar', { texture: 'water', label: 'Calendar' }],
  ['investors', { texture: 'metal', label: 'Investors' }],
  ['press', { texture: 'silk', label: 'Press' }],
  ['contact', { texture: 'metal', label: 'Contact' }],
  ['trust', { texture: 'contours', label: 'Trust' }],
  ['legal', { texture: 'ink', label: 'Legal' }],
  ['sitemap', { texture: 'smoke', label: 'Sitemap' }],
];

const FALLBACK: PagePost = { texture: 'ink', label: 'Wesan' };

/** The post of a page and its number in the series, from its path. */
export function postFor(pathname: string): PagePost & { n: string } {
  const segment = pathname.split('/')[1] ?? '';
  const i = PAGES.findIndex(([s]) => s === segment);
  const post = i < 0 ? FALLBACK : PAGES[i][1];
  return { ...post, n: i < 0 ? '00' : String(i + 2).padStart(2, '0') };
}

/** The CSS image of a texture, AVIF first. */
export function textureImage(name: Texture, paper = false) {
  const base = `/textures/${name}${paper ? '-paper' : ''}`;
  return `image-set(url(${base}.avif) type("image/avif"), url(${base}.webp) type("image/webp"))`;
}
