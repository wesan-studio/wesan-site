/* The picture a release carries: the blade of the product it is about, or none for news of the company
   itself, which carries the mark. */
const BLADE: Record<string, string> = {
  'meltir-5': 'meltir',
  'levios-ai-live': 'levios-ai',
  'dante-live': 'dante',
  'dante-v06': 'dante',
  'bidbunch-live': 'bidbunch',
  'block-forge-live': 'block-forge',
  'empire-inc-live': 'empire-inc',
};

export const newsBlade = (slug: string): string | undefined => BLADE[slug];
