/* The picture a release carries: the blade of the product it is about, or none for news of the company
   itself, which carries the mark. */
const BLADE: Record<string, string> = {
  'dante-v06': 'dante',
  'wesan-studio-forming': 'backgammon-arena',
};

export const newsBlade = (slug: string): string | undefined => BLADE[slug];
