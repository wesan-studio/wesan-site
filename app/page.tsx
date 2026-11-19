import Link from 'next/link';
import type { CSSProperties } from 'react';
import { NEWS_SCENES } from './_components/dither-shader';
import { DitherStill } from './_components/dither';
import Image from 'next/image';
import { GameShelf, ProductMark, ProductRow, StatusPill, StoreLinks } from './_components/portfolio';
import { getContent, getNewsBySlugs, getNewsItems } from '@/lib/content';
import { getPortfolio, type PortfolioItem } from '@/lib/portfolio';

const tint = (item: PortfolioItem) => (item.accent ? ({ '--p': item.accent } as CSSProperties) : undefined);

/** A product in focus: large, on its own colour, with its line and where to get it. */
function FocusCard({ item, desc }: { item: PortfolioItem; desc?: string }) {
  return (
    <article className={`focus-card${item.cover ? ' has-cover' : ''}`} style={tint(item)}>
      <Link href={item.href} className="focus-link" aria-label={item.name} />
      <div className="focus-top">
        <ProductMark item={item} size={52} />
        <StatusPill item={item} />
      </div>
      <div className="focus-body">
        <h3 className="focus-name">{item.name}</h3>
        <p className="focus-line">{item.line}</p>
        {desc && <p className="focus-desc">{desc}</p>}
      </div>
      <StoreLinks item={item} />
      {item.cover && (
        <div className="focus-cover">
          <Image unoptimized src={item.cover.src} alt={item.cover.alt} width={540} height={540} />
        </div>
      )}
    </article>
  );
}

export default async function HomePage() {
  const content = await getContent();
  const c = content.pages.home;
  const software = (content.pages.software as unknown as { products: { slug?: string; name: string; desc: string }[] }).products;
  const descOf = (slug: string) => software.find((p) => (p.slug ?? p.name.toLowerCase()) === slug)?.desc;

  const portfolio = await getPortfolio();
  const focus = portfolio.filter((p) => p.focus);
  const apps = portfolio.filter((p) => !p.focus && p.division === 'software');
  const games = portfolio.filter((p) => p.division === 'studio');

  const featured = await getNewsBySlugs(c.newsroomSlugs);
  // Same scene as the release's own page, so a story keeps its picture everywhere.
  const order = (await getNewsItems()).map((n) => n.slug);
  const newsPos = (slug: string) => Math.max(0, order.indexOf(slug));
  const newsScene = (slug: string) => NEWS_SCENES[newsPos(slug) % NEWS_SCENES.length];
  const [lead, ...moreNews] = featured;

  return (
    <>
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div className="home-hero-copy">
            <h1 className="h-display" style={{ whiteSpace: 'pre-line' }}>{c.hero.title}</h1>
            <p className="hero-lead">{c.hero.lead}</p>
            <div className="hero-ctas">
              {c.hero.ctas.map((cta) => (
                <Link key={cta.href} href={cta.href} className={`btn${cta.variant === 'solid' ? ' solid' : ''}`}>
                  {cta.label}{cta.variant === 'solid' ? <> <span className="arr">→</span></> : null}
                </Link>
              ))}
            </div>
          </div>

          <aside className="hero-progress" aria-label={c.progress.title}>
            <div className="progress-head">
              <span>{c.progress.title}</span>
            </div>
            <p className="progress-focus">{c.progress.focus}</p>
            <ol className="progress-steps">
              {c.progress.steps.map((step) => (
                <li key={step.when + step.what} className={step.done ? 'is-done' : 'is-next'}>
                  <span className="progress-when">{step.when}</span>
                  <span className="progress-what">{step.what}</span>
                </li>
              ))}
            </ol>
            <Link href={c.progress.cta.href} className="progress-cta">{c.progress.cta.label} <span className="arr">→</span></Link>
          </aside>
        </div>
      </section>


      <section className="section">
        <div className="container">
          <p className="statement">{c.manifesto.body}</p>
        </div>
      </section>

      <section className="section direction">
        <div className="container">
          <h2 className="h-1 mb-8">{c.direction.title}</h2>
          <ol className="goals">
            {c.direction.goals.map((goal) => (
              <li key={goal.title}>
                <h3>{goal.title}</h3>
                <p>{goal.text}</p>
                <Link href={goal.href} className="text-link">{goal.link} →</Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="products" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="between mb-8">
            <h2 className="h-1">What we build</h2>
            <Link href="/software" className="text-link">Software →</Link>
          </div>
          <div className="focus-grid">
            {focus.map((item) => <FocusCard key={item.slug} item={item} desc={descOf(item.slug)} />)}
          </div>
          <ul className="p-list">
            {apps.map((item) => <ProductRow key={item.slug} item={item} />)}
          </ul>
        </div>
      </section>

      <section className="section games-band">
        <div className="container">
          <div className="between mb-8">
            <div>
              <h2 className="h-1">Wesan Studio</h2>
              <p className="lead" style={{ marginTop: 12 }}>Mobile games made to be played a few minutes a day, for years.</p>
            </div>
            <Link href="/studio" className="text-link">Studio →</Link>
          </div>
          <GameShelf items={games} />
        </div>
      </section>

      {lead && (
        <section className="section">
          <div className="container">
            <div className="between mb-8">
              <h2 className="h-1">{c.newsroomHead.title}</h2>
              <Link href={c.newsroomHead.viewAllHref!} className="text-link">{c.newsroomHead.viewAllLabel} →</Link>
            </div>
            <div className="news-grid">
              <Link href={`/newsroom/${lead.slug}`} className="news-card news-lead">
                <div className="photo news-media"><DitherStill scene={newsScene(lead.slug)} seed={newsPos(lead.slug) + 2} gain={0.8} /></div>
                <p className="news-meta">{lead.date}</p>
                <h3 className="news-title">{lead.what}</h3>
              </Link>
              <div className="news-side">
                {moreNews.map((it) => (
                  <Link key={it.slug} href={`/newsroom/${it.slug}`} className="news-card news-row">
                    <p className="news-meta">{it.date}</p>
                    <h3 className="news-title small">{it.what}</h3>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container founder">
          <p className="founder-quote">&ldquo;{c.founderLetter.quote}&rdquo;</p>
          <Link href={c.founderLetter.ctaHref} className="btn">{c.founderLetter.ctaLabel} <span className="arr">→</span></Link>
        </div>
      </section>
    </>
  );
}
