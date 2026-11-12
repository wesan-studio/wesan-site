import Link from 'next/link';
import { sentence } from '../_components/detail-hero';
import { Photo, SectionHead } from '../_components/lib';
import { getContent, productDivision, type ProductPage, type Tone } from '@/lib/content';

export const metadata = {
  title: 'Studio',
  description: 'Wesan Studio makes mobile games: Empire Inc. and Block Forge are live, with Okey 101 Arena, Backgammon Arena and BidBunch on the way.',
};

interface StudioContent {
  hero: { tags: { label: string; variant: string }[]; fig: string; title: string; photo: { tone: Tone; ratio: string; caption: string; label: string } };
  manifesto: string;
  projectsHead: { num: string; label: string; title: string };
  inBuildHead: { num: string; label: string; title: string };
  principlesHead: { num: string; label: string; title: string };
  principles: [string, string][];
  footerStamp: { eyebrow: string; line: string };
}

function GameCard({ g }: { g: ProductPage }) {
  const live = g.status === 'LIVE';
  return (
    <Link href={`/studio/${g.slug}`} className="card product-card game-card">
      <div className="product-head">
        {g.icon
          // eslint-disable-next-line @next/next/no-img-element
          ? <img src={g.icon} alt="" width={56} height={56} className="game-icon" />
          : <span className="game-icon game-icon-empty" aria-hidden="true" />}
        <div>
          <h3 className="card-title" style={{ marginBottom: 0 }}>{g.name}</h3>
          <div className="product-sub">{g.meta}</div>
        </div>
      </div>
      <p className="product-desc">{g.lede}</p>
      <div className="product-foot">
        <span className={live ? 'status-live' : undefined}>{sentence(g.status)}</span>
        <span aria-hidden="true">→</span>
      </div>
    </Link>
  );
}

export default async function StudioPage() {
  const content = await getContent();
  const c = (content.pages.studio as unknown) as StudioContent;
  const games = content.collections.products.filter((p) => productDivision(p) === 'studio');
  const released = games.filter((g) => g.status !== 'IN DEVELOPMENT');
  const inBuild = games.filter((g) => g.status === 'IN DEVELOPMENT');

  return (
    <>
      <section className="page-head">
        <div className="container">
          <h1 className="h-display" style={{ maxWidth: '20ch' }}>{c.hero.title}</h1>
        </div>
      </section>
      <div className="page-figure">
        <Photo tone={c.hero.photo.tone} ratio="3/1" gain={0.7} />
      </div>


      <section className="section">
        <div className="container">
          <p className="serif" style={{ fontSize: '32px', lineHeight: 1.4, letterSpacing: '-0.012em', maxWidth: '36ch' }}>{c.manifesto}</p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--paper-2)' }}>
        <div className="container">
          <SectionHead num={c.projectsHead.num} label={c.projectsHead.label} title={c.projectsHead.title} />
          <div className="row row-3">
            {released.map((g) => <GameCard key={g.slug} g={g} />)}
          </div>
        </div>
      </section>

      {inBuild.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead num={c.inBuildHead.num} label={c.inBuildHead.label} title={c.inBuildHead.title} />
            <div className="row row-3">
              {inBuild.map((g) => <GameCard key={g.slug} g={g} />)}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <SectionHead num={c.principlesHead.num} label={c.principlesHead.label} title={c.principlesHead.title} />
          <div className="row row-3 mt-8">
            {c.principles.map(([h, b]) => (
              <div key={h} className="card">
                <h3 className="card-title">{sentence(h)}</h3>
                <p style={{ fontSize: '14.5px', color: 'var(--ink-2)', lineHeight: 1.6 }}>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: 'center', background: 'var(--paper-2)' }}>
        <span className="eyebrow">{c.footerStamp.eyebrow}</span>
        <p style={{ fontSize: '14px', color: 'var(--ink-3)', marginTop: '8px' }}>{c.footerStamp.line}</p>
      </section>
    </>
  );
}
