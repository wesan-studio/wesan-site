import Link from 'next/link';
import { NEWS_SCENES } from './_components/dither-shader';
import { DitherStill } from './_components/dither';
import { Explorer } from './_components/explorer';
import { getContent, getNewsBySlugs, getNewsItems } from '@/lib/content';
import { getPortfolio, type Status } from '@/lib/portfolio';

const STAGES: { status: Status; label: string }[] = [
  { status: 'live', label: 'Live in stores' },
  { status: 'soon', label: 'In review or coming soon' },
  { status: 'building', label: 'In development' },
];

export default async function HomePage() {
  const content = await getContent();
  const c = content.pages.home;

  // Focus products open the software list; the rest keep the live-first order getPortfolio gives.
  const portfolio = await getPortfolio();
  const software = portfolio.filter((p) => p.division === 'software').sort((a, b) => Number(b.focus) - Number(a.focus));
  const games = portfolio.filter((p) => p.division === 'studio');
  const groups = [
    { name: 'Software', href: '/software', items: software },
    { name: 'Wesan Studio', href: '/studio', items: games },
  ];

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
          <div className="portfolio-head">
            <h2 className="h-1">What we build</h2>
            <p className="lead">{portfolio.length} products across software and mobile games. Pick one to see what it does, how far along it is and where to get it.</p>
          </div>
          <dl className="portfolio-stats">
            {STAGES.map((s) => (
              <div key={s.status}>
                <dt>{s.label}</dt>
                <dd>{portfolio.filter((p) => p.status === s.status).length}</dd>
              </div>
            ))}
            <div className="portfolio-stats-link">
              <dt>Investors</dt>
              <dd><Link href="/investors" className="text-link">How we are funded →</Link></dd>
            </div>
          </dl>
          <Explorer groups={groups} initial={software[0]?.slug ?? games[0].slug} />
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
