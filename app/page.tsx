import Link from 'next/link';
import { Blades } from './_components/blades';
import { Dot } from './_components/dot';
import { Post } from './_components/post';
import { GameRail } from './_components/game-rail';
import { Measured } from './_components/measured';
import { StatusPill, StoreLinks } from './_components/portfolio';
import { Phones, Window } from './_components/screens';
import { SatinMark } from './_components/satin-mark';
import { WorkWeeks } from './_components/work-weeks';
import { ACTIVITY } from '@/lib/activity';
import { getContent, getNewsBySlugs } from '@/lib/content';
import { desktopFor, getPortfolio, screensFor, type PortfolioItem } from '@/lib/portfolio';
import { readServices } from '@/lib/services';
import './home.css';

export const revalidate = 300;

/** A mono label over a heading, numbered in the home page's own series of nine, as the hero's figure line is. */
function Kick({ n, children }: { n: string; children: React.ReactNode }) {
  return <p className="kick lbl">N° {n} · {children}</p>;
}

function Feature({ item, desc, children }: { item: PortfolioItem; desc?: string; children?: React.ReactNode }) {
  return (
    <article className="feature-card" id={item.slug} style={item.accent ? ({ '--p': item.accent } as React.CSSProperties) : undefined}>
      <div className="feature-copy">
        <h3><Link href={item.href}><Dot>{item.name}</Dot></Link></h3>
        <p>{desc}</p>
        <div className="feature-meta"><StatusPill item={item} /><StoreLinks item={item} /></div>
      </div>
      {children}
    </article>
  );
}

export default async function HomePage() {
  const content = await getContent();
  const c = content.pages.home;
  const software = (content.pages.software as unknown as { products: { slug?: string; name: string; desc: string }[] }).products;
  const descOf = (slug: string) => software.find((p) => (p.slug ?? p.name.toLowerCase()) === slug)?.desc;

  const [portfolio, probes, news] = await Promise.all([getPortfolio(), readServices(), getNewsBySlugs(c.newsroomSlugs)]);
  const bySlug = new Map(portfolio.map((p) => [p.slug, p]));
  const games = portfolio.filter((p) => p.division === 'studio');
  const meltir = bySlug.get('meltir');
  const levios = bySlug.get('levios-ai');
  const others = portfolio.filter((p) => p.division === 'software' && !p.focus);
  const desktop = desktopFor('meltir')[0];

  const blades = ACTIVITY.products.flatMap((p) => bySlug.get(p.slug) ?? []);
  const rows = ACTIVITY.products.map((p) => ({ slug: p.slug, name: p.name, weekly: p.weekly, accent: bySlug.get(p.slug)?.accent }));
  const up = probes.filter((p) => p.up).length;

  return (
    <div className="home">
      <Post as="section" className="hero" texture="dunes" tl="N° 01 · Wesan" tr={`01 / 09 · ${content.common.founded}`}>
        <div className="container hero-copy">
          <h1 className="h-display"><Dot>{c.hero.title}</Dot></h1>
          <div className="hero-side">
            <p>{c.hero.lead}</p>
            <div className="hero-ctas">
              {c.hero.ctas.map((cta) => (
                <Link key={cta.href} href={cta.href} className={`btn${cta.variant === 'solid' ? ' solid' : ''}`}>{cta.label}</Link>
              ))}
            </div>
          </div>
        </div>
        <Blades items={blades} />
      </Post>

      <Post as="section" className="statement-post" texture="contours" tl={`N° 02 · ${c.manifesto.label}`} tr="02 / 09">
        <div className="container"><p className="statement"><Dot>{c.manifesto.body}</Dot></p></div>
      </Post>

      <section className="section" id="products">
        <div className="container">
          <Kick n="03">Products</Kick>
          <div className="features">
            {meltir && (
              <Feature item={meltir} desc={descOf('meltir')}>
                {desktop && <Window screen={desktop} />}
              </Feature>
            )}
            {levios && <Feature item={levios} desc={descOf('levios-ai')}><Phones screens={screensFor('levios-ai').slice(0, 4)} /></Feature>}
            <div className="feature-pair">
              {others.map((item) => <Feature key={item.slug} item={item} desc={descOf(item.slug)} />)}
            </div>
          </div>
        </div>
      </section>

      <Post as="section" className="section games-band" texture="smoke" tl="N° 04 · Wesan Studio" tr="04 / 09">
        <GameRail items={games} title="Wesan Studio" lead="Mobile games made to be played a few minutes a day, for years." more={{ href: '/studio', label: 'Studio' }} />
      </Post>

      <section className="section" id="work">
        <div className="container">
          <Kick n="05">Work</Kick>
          <h2 className="h-1 mb-8"><Dot>Half a year of work</Dot></h2>
          <WorkWeeks weeks={ACTIVITY.weeks} rows={rows} />
          <div className="services">
            <p>{up} of {probes.length} services answering</p>
            <ul>{probes.map((p) => <li key={p.host}>{p.host} <b>{p.up ? `${p.ms} ms` : 'no answer'}</b></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section" id="measured">
        <div className="container">
          <Kick n="06">Measured</Kick>
          <h2 className="h-1 mb-8"><Dot>Measured</Dot></h2>
          <Measured names={Object.fromEntries(portfolio.map((p) => [p.slug, p.name]))} />
        </div>
      </section>

      <section className="section" id="progress">
        <div className="container">
          <Kick n="07">Progress</Kick>
          <div className="between mb-8">
            <h2 className="h-1"><Dot>{c.progress.title}</Dot></h2>
            <Link href={c.progress.cta.href} className="text-link">{c.progress.cta.label} →</Link>
          </div>
          <ol className="steps">
            {c.progress.steps.map((s) => (
              <li key={s.when + s.what} data-done={s.done || undefined}>
                <i aria-hidden="true" />
                <b>{s.when}</b>
                <span>{s.what}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {news.length > 0 && (
        <section className="section">
          <div className="container">
            <Kick n="08">Newsroom</Kick>
            <div className="between mb-8">
              <h2 className="h-1"><Dot>{c.newsroomHead.title}</Dot></h2>
              <Link href={c.newsroomHead.viewAllHref!} className="text-link">{c.newsroomHead.viewAllLabel} →</Link>
            </div>
            <ol className="news">
              {news.map((n) => (
                <li key={n.slug}><Link href={`/newsroom/${n.slug}`}><span>{n.date}</span><b>{n.what}</b></Link></li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <Post as="section" className="section closing" texture="clouds-moon" tl={`N° 09 · ${c.founderLetter.label}`} tr="09 / 09">
        <div className="container">
          <SatinMark className="closing-mark" />
          <p className="founder-quote">&ldquo;{c.founderLetter.quote}&rdquo;</p>
          <Link href={c.founderLetter.ctaHref} className="btn">{c.founderLetter.ctaLabel}</Link>
        </div>
      </Post>
    </div>
  );
}
