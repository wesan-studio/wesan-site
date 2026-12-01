import Image from 'next/image';
import Link from 'next/link';
import { Blades } from './_components/blades';
import { GameRail } from './_components/game-rail';
import { Measured } from './_components/measured';
import { StatusPill, StoreLinks } from './_components/portfolio';
import { SatinMark } from './_components/satin-mark';
import { WorkWeeks } from './_components/work-weeks';
import { ACTIVITY } from '@/lib/activity';
import { getContent, getNewsBySlugs } from '@/lib/content';
import { desktopFor, getPortfolio, screensFor, type PortfolioItem } from '@/lib/portfolio';
import { readServices } from '@/lib/services';
import './home.css';

export const revalidate = 300;

function Feature({ item, desc, children }: { item: PortfolioItem; desc?: string; children?: React.ReactNode }) {
  return (
    <article className="feature-card" id={item.slug}>
      <div className="feature-copy">
        <h3><Link href={item.href}>{item.name}</Link></h3>
        <p>{desc}</p>
        <div className="feature-meta"><StatusPill item={item} /><StoreLinks item={item} /></div>
      </div>
      {children}
    </article>
  );
}

function Phones({ slug, count }: { slug: string; count: number }) {
  return (
    <div className="phones">
      {screensFor(slug).slice(0, count).map((s) => (
        <div key={s.src} className="phone"><Image unoptimized src={s.src} alt={s.alt} width={s.width} height={s.height} /></div>
      ))}
    </div>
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

  const blades = ACTIVITY.products.flatMap((p) => {
    const item = bySlug.get(p.slug);
    return item ? [{ item, line: item.line }] : [];
  });
  const rows = ACTIVITY.products.map((p) => ({ slug: p.slug, name: p.name, weekly: p.weekly, accent: bySlug.get(p.slug)?.accent }));
  const up = probes.filter((p) => p.up).length;

  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-copy">
          <h1 className="h-display">{c.hero.title}</h1>
          <div className="hero-side">
            <p>{c.hero.lead}</p>
            <div className="hero-ctas">
              {c.hero.ctas.map((cta) => (
                <Link key={cta.href} href={cta.href} className={`btn${cta.variant === 'solid' ? ' solid' : ''}`}>{cta.label}</Link>
              ))}
            </div>
          </div>
        </div>
        <Blades blades={blades} />
      </section>

      <section className="section">
        <div className="container"><p className="statement">{c.manifesto.body}</p></div>
      </section>

      <section className="section" id="products">
        <div className="container features">
          {meltir && (
            <Feature item={meltir} desc={descOf('meltir')}>
              {desktop && <div className="feature-window"><Image unoptimized src={desktop.src} alt={desktop.alt} width={desktop.width} height={desktop.height} /></div>}
            </Feature>
          )}
          {levios && <Feature item={levios} desc={descOf('levios-ai')}><Phones slug="levios-ai" count={4} /></Feature>}
          <div className="feature-pair">
            {others.map((item) => <Feature key={item.slug} item={item} desc={descOf(item.slug)} />)}
          </div>
        </div>
      </section>

      <section className="section games-band">
        <GameRail items={games} title="Wesan Studio" lead="Mobile games made to be played a few minutes a day, for years." more={{ href: '/studio', label: 'Studio' }} />
      </section>

      <section className="section" id="work">
        <div className="container">
          <h2 className="h-1 mb-8">Half a year of work</h2>
          <WorkWeeks weeks={ACTIVITY.weeks} rows={rows} />
          <div className="services">
            <p>{up} of {probes.length} services answering</p>
            <ul>{probes.map((p) => <li key={p.host}>{p.host} <b>{p.up ? `${p.ms} ms` : 'no answer'}</b></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="section" id="measured">
        <div className="container">
          <h2 className="h-1 mb-8">Measured</h2>
          <Measured />
        </div>
      </section>

      <section className="section" id="progress">
        <div className="container">
          <div className="between mb-8">
            <h2 className="h-1">{c.progress.title}</h2>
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
            <div className="between mb-8">
              <h2 className="h-1">{c.newsroomHead.title}</h2>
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

      <section className="section closing">
        <div className="container">
          <SatinMark className="closing-mark" />
          <p className="founder-quote">&ldquo;{c.founderLetter.quote}&rdquo;</p>
          <Link href={c.founderLetter.ctaHref} className="btn">{c.founderLetter.ctaLabel}</Link>
        </div>
      </section>
    </div>
  );
}
