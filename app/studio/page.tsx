import { Blades } from '../_components/blades';
import { PageHead, Section, Terms } from '../_components/page-head';
import { ProductRow } from '../_components/portfolio';
import { getContent } from '@/lib/content';
import { getPortfolio } from '@/lib/portfolio';
import { label } from '@/lib/text';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/studio', 'Studio', 'Wesan Studio makes mobile games: Empire Inc., Block Forge and BidBunch are live, with Okey 101 Arena and Backgammon Arena on the way.');

interface StudioContent {
  hero: { title: string };
  manifesto: string;
  projectsHead: { title: string };
  principlesHead: { title: string };
  principles: [string, string][];
}

export default async function StudioPage() {
  const c = (await getContent()).pages.studio as unknown as StudioContent;
  const games = (await getPortfolio()).filter((p) => p.division === 'studio');

  return (
    <>
      <PageHead title={c.hero.title} lede={c.manifesto} />
      <Blades items={games} label="Games" />

      <Section title={c.projectsHead.title}>
        <ul className="p-list">{games.map((g) => <ProductRow key={g.slug} item={g} />)}</ul>
      </Section>

      <Section title={c.principlesHead.title} band>
        <Terms items={c.principles.map(([h, b]) => [label(h), b] as const)} />
      </Section>
    </>
  );
}
