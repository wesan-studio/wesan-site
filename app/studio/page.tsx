import { GameShelf, Principles, ProductRow } from '../_components/portfolio';
import { getContent } from '@/lib/content';
import { getPortfolio } from '@/lib/portfolio';

export const metadata = {
  title: 'Studio',
  description: 'Wesan Studio makes mobile games: Empire Inc., Block Forge and BidBunch are live, with Okey 101 Arena and Backgammon Arena on the way.',
};

interface StudioContent {
  hero: { title: string };
  manifesto: string;
  projectsHead: { title: string };
  inBuildHead: { title: string };
  principlesHead: { title: string };
  principles: [string, string][];
}

export default async function StudioPage() {
  const c = (await getContent()).pages.studio as unknown as StudioContent;
  const games = (await getPortfolio()).filter((p) => p.division === 'studio');
  const released = games.filter((g) => g.status !== 'building');
  const inBuild = games.filter((g) => g.status === 'building');

  return (
    <>
      <section className="division-head">
        <div className="container">
          <h1 className="h-display">{c.hero.title}</h1>
          <p className="lead">{c.manifesto}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <h2 className="h-1 mb-8">{c.projectsHead.title}</h2>
          <GameShelf items={released} />
        </div>
      </section>

      {inBuild.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 className="h-2 mb-6">{c.inBuildHead.title}</h2>
            <ul className="p-list">
              {inBuild.map((g) => <ProductRow key={g.slug} item={g} />)}
            </ul>
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="h-2 mb-6">{c.principlesHead.title}</h2>
          <Principles items={c.principles} />
        </div>
      </section>
    </>
  );
}
