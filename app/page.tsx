import Image from 'next/image';
import Link from 'next/link';
import { Fragment, type CSSProperties } from 'react';
import { Dot } from './_components/dot';
import { Ground } from './_components/ground';
import { SatinMark } from './_components/satin-mark';
import { Story } from './_components/story';
import { WorkWeeks } from './_components/work-weeks';
import { ACTIVITY } from '@/lib/activity';
import { getContent, getNewsBySlugs } from '@/lib/content';
import { desktopFor, getPortfolio, screensFor, type PortfolioItem } from '@/lib/portfolio';
import { BIDS, REEL, RETRIEVAL, WAKE_WORD } from '@/lib/measured';
import { BIO, textureImage } from '@/lib/posts';
import { readServices } from '@/lib/services';
import { sentence } from '@/lib/text';
import './home.css';

export const revalidate = 300;

const pad = (n: number) => String(n).padStart(2, '0');
const oneLine = (s: string) => s.replace(/\s*\n\s*/g, ' ');
const accent = (item?: PortfolioItem) => (item?.accent ? ({ '--p': item.accent } as CSSProperties) : undefined);

/** A real screen on one of a frame's depth layers: x, y, h in percent of the shots box, r the tilt, d the
    depth (how fast it travels against the frame as the reel scrolls: under 1 lags behind, over 1 runs ahead). */
interface Shot { src: string; alt: string; width: number; height: number; x: number; y: number; h: number; r: number; d: number }

/* The products the story passes through, in order. Each has its screens on two or three depth layers; the
   back layer is the widest picture (a desk capture where there is one), the front a single phone. */
const FOCUS: { slug: string; shots: (slug: string) => Shot[] }[] = [
  {
    slug: 'meltir',
    shots: (slug) => {
      const [desk] = desktopFor(slug);
      const s = screensFor(slug);
      return [
        ...(desk ? [{ ...desk, x: 0, y: 14, h: 56, r: -2, d: 0.55 }] : []),
        { ...s[1], x: 48, y: 22, h: 74, r: -3.5, d: 1 },
        { ...(s[4] ?? s[0]), x: 72, y: 2, h: 84, r: 3, d: 1.45 },
      ];
    },
  },
  {
    slug: 'levios-ai',
    shots: (slug) => {
      const s = screensFor(slug);
      return [
        { ...s[0], x: 4, y: 16, h: 76, r: -4, d: 0.55 },
        { ...s[2], x: 34, y: 0, h: 92, r: 2, d: 1 },
        { ...s[3], x: 64, y: 18, h: 78, r: 5, d: 1.45 },
      ];
    },
  },
  {
    slug: 'dante',
    shots: (slug) => {
      const s = screensFor(slug);
      return [
        { ...s[0], x: 4, y: 8, h: 86, r: 0, d: 0.55 },
        { ...s[3], x: 36, y: 0, h: 92, r: 0, d: 1 },
        { ...s[2], x: 68, y: 12, h: 84, r: 0, d: 1.45 },
      ];
    },
  },
];

/* The proof row: the last, measured result of each case in lib/measured.ts, with what it was before. */
const PROOF = [
  { slug: 'meltir', value: WAKE_WORD.at(-1)!.text, was: `from ${WAKE_WORD[0].text}`, what: 'memory while waiting for the wake word' },
  { slug: 'levios-ai', value: REEL.at(-1)!.text, was: `from ${REEL[0].text}`, what: 'time to a reel preview' },
  { slug: 'dante', value: `${RETRIEVAL.runs.at(-1)!.hit}/${RETRIEVAL.total}`, was: `from ${RETRIEVAL.runs[0].hit}/${RETRIEVAL.total}`, what: 'questions matched to the right topic' },
  { slug: 'bidbunch', value: BIDS.at(-1)!.text, was: `from ${BIDS[0].text}`, what: 'a bid with 2,000 players, 95th percentile' },
];

/** A hairline the full width of the page with a crop mark where it crosses each rail: the chapters are
    divided by lines, not put in boxes. The story's thread lights a knot on each one as it passes. */
const Rule = ({ className }: { className?: string }) => <div className={`rule${className ? ` ${className}` : ''}`} aria-hidden="true" />;

/** A heading with a few words slanted at the W's angle; the last word ends on the coloured period (Dot). */
function Voiced({ text, words }: { text: string; words: string[] }) {
  const parts = text.trim().split(/(\s+)/);
  const last = parts.length - 1;
  return parts.map((p, i) => {
    const word = i === last ? <Dot>{p}</Dot> : p;
    return words.includes(p.replace(/[^\p{L}\p{N}]/gu, '')) ? <span key={i} className="slant">{word}</span> : <Fragment key={i}>{word}</Fragment>;
  });
}

const Lockup = <span className="lockup"><span className="brand-mark" />Wesan</span>;

export default async function HomePage() {
  const content = await getContent();
  const c = content.pages.home;
  const titleOf = (slug: string) => oneLine(content.collections.products.find((p) => p.slug === slug)?.title ?? '');

  const [portfolio, probes, news] = await Promise.all([getPortfolio(), readServices(), getNewsBySlugs(c.newsroomSlugs)]);
  const bySlug = new Map(portfolio.map((p) => [p.slug, p]));
  const focus = FOCUS.flatMap((f) => (bySlug.has(f.slug) ? [{ ...f, item: bySlug.get(f.slug)! }] : []));
  const rest = portfolio.filter((p) => !focus.some((f) => f.slug === p.slug));
  const rows = ACTIVITY.products.map((p) => ({ slug: p.slug, name: p.name, weekly: p.weekly, accent: bySlug.get(p.slug)?.accent }));
  const up = probes.filter((p) => p.up).length;

  // The hero's first two lines are the headline; the third is its kicker.
  const [lineA, lineB, ...kicker] = c.hero.title.split('\n');
  const main = c.hero.ctas.find((x) => x.variant === 'solid') ?? c.hero.ctas[0];
  const bandShots = focus.flatMap((f) => screensFor(f.slug).slice(0, 2));
  const manifesto = c.manifesto.body.trim().split(/\s+/);

  return (
    <div className="home">
      <Ground texture="contours" />
      <Story />
      {/* The thread: one bright line down the left rail that draws itself with the scroll (story.tsx). */}
      <div className="thread" aria-hidden="true"><i className="thread-line" /><i className="thread-head" /></div>

      {/* 1 · The hero, joined by its proof. */}
      <section className="hero">
        <div className="sec-in hero-in">
          <div className="hero-head">
            {kicker.length > 0 && <p className="lbl kick">{kicker.join(' ')}</p>}
            {/* Painted with the first frame: no load animation and no hidden state, only the scroll's scale. */}
            <h1 className="giant hero-title">{lineA}<br /><Voiced text={lineB} words={['Useful']} /></h1>
            <div className="hero-foot">
              <p className="say">{c.hero.lead}</p>
              {/* The nav carries the one action on a wide screen; a phone's nav hides it, so it stands here. */}
              <Link href={main.href} className="btn solid hero-go">{main.label} <span className="arr" aria-hidden="true">→</span></Link>
            </div>
          </div>
          <dl className="proof-row" aria-label="Measured results">
            {PROOF.map((f) => {
              const item = bySlug.get(f.slug);
              return (
                <div key={f.slug} style={accent(item)}>
                  <dt>{item ? <Link href={item.href}>{item.name}</Link> : f.slug}, {f.what}</dt>
                  <dd className="proof-value">{f.value}</dd>
                  <dd className="proof-was">{f.was}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </section>

      {/* 2 · The products, one pinned sideways sequence on a wide screen, a column of frames elsewhere. */}
      <section className="reel" aria-label="Products">
        <Rule />
        <div className="reel-track">
          {focus.map(({ slug, shots, item }, i) => (
            <article key={slug} id={slug} className="rf" style={accent(item)}>
              <div className="rf-shots">
                {shots(slug).map((s) => (
                  <div key={s.src} className={`fl${s.width > s.height ? ' is-wide' : ''}`} data-depth={s.d}
                    style={{ '--x': s.x, '--y': s.y, '--h': s.h, '--r': `${s.r}deg`, '--ar': `${s.width} / ${s.height}`, zIndex: Math.round(s.d * 10) } as CSSProperties}>
                    <Image unoptimized src={s.src} alt={s.alt} width={s.width} height={s.height} loading={i === 0 ? 'eager' : 'lazy'} />
                  </div>
                ))}
              </div>
              <div className="rf-copy">
                <p className="rf-no" aria-hidden="true">{pad(i + 1)}<span>/{pad(focus.length)}</span></p>
                <h2 className="rf-name"><Link href={item.href}><Dot>{item.name}</Dot></Link></h2>
                <p className="rf-line">{titleOf(slug)}</p>
                <p className="rf-links">
                  <Link href={item.href} className="tlink">{item.name} <span aria-hidden="true">→</span></Link>
                  {item.links.filter((l) => l.kind !== 'instagram').map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="tlink is-quiet">{l.kind === 'appstore' ? 'App Store' : l.kind === 'play' ? 'Google Play' : l.label} <span aria-hidden="true">↗</span></a>
                  ))}
                </p>
              </div>
            </article>
          ))}
        </div>
        <i className="reel-progress" aria-hidden="true" />
      </section>

      <section className="sec index-sec" id="products">
        <Rule />
        <div className="sec-in">
          <h2 className="sec-title"><Voiced text={sentence(c.marquee.label)} words={['building']} /></h2>
          <ol className="index">
            {rest.map((item, i) => {
              const shot = screensFor(item.slug)[0] ?? item.art;
              return (
                <li key={item.slug}>
                  <Link href={item.href} className="ix" style={accent(item)}>
                    <span className="ix-no">{pad(i + 1)}</span>
                    <span className="ix-name"><Dot>{item.name}</Dot></span>
                    <span className="ix-line">{titleOf(item.slug)}</span>
                    <span className="ix-meta">{item.statusLabel} · {item.line}</span>
                    {shot && (
                      <span className={`ix-shot${i % 2 ? ' is-tilt-left' : ''}`} aria-hidden="true">
                        <Image unoptimized src={shot.src} alt="" width={'width' in shot ? shot.width : 640} height={'height' in shot ? shot.height : 800} loading="lazy" />
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 3 · The statement band: its run follows the scroll's speed and direction (story.tsx). */}
      <section className="band" aria-hidden="true" style={{ '--tex': textureImage('contours', true), '--tex-dark': textureImage('contours') } as CSSProperties}>
        <div className="band-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="band-set">
              {bandShots.map((shot, i) => (
                <span key={shot.src} className="band-item">
                  <span className="band-words">{i % 2 ? lineB : lineA}</span>
                  <span className={`band-shot${i % 2 ? ' is-left' : ''}`}><Image unoptimized src={shot.src} alt="" width={shot.width} height={shot.height} loading="lazy" /></span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* 4 · The manifesto; its words light up one by one with the scroll. */}
      <section className="sec manifesto">
        <figure className="sec-in manifesto-in">
          <span className="quote-mark" aria-hidden="true"><i /><i /></span>
          <blockquote>
            <p className="manifesto-text">
              {manifesto.map((w, i) => (
                <span key={i} className="mw">{i === manifesto.length - 1 ? <Dot>{w}</Dot> : w}{i < manifesto.length - 1 ? ' ' : ''}</span>
              ))}
            </p>
          </blockquote>
          <figcaption className="by"><span aria-hidden="true" />{sentence(c.manifesto.label)}</figcaption>
        </figure>
      </section>

      {/* 5 · Now: the work, the steps and the news in one index. */}
      <section className="sec now" id="progress">
        <Rule />
        <div className="sec-in">
          <div className="now-head">
            <h2 className="sec-title"><Dot>{c.progress.title}</Dot></h2>
            <p className="say now-focus">{c.progress.focus}</p>
          </div>

          <div className="now-work" id="work">
            <h3 className="now-h">Half a year of work</h3>
            <WorkWeeks weeks={ACTIVITY.weeks} rows={rows} />
            <p className="now-services">
              <span>{up} of {probes.length} services answering</span>
              {probes.map((s) => <span key={s.host}>{s.host} <b>{s.up ? `${s.ms} ms` : 'no answer'}</b></span>)}
            </p>
          </div>

          <div className="now-pair">
            <div>
              <h3 className="now-h">Progress</h3>
              <ol className="ledger">
                {c.progress.steps.map((s) => (
                  <li key={s.when + s.what} data-done={s.done || undefined}>
                    <span className="ledger-when">{s.when}</span>
                    <b>{s.what}</b>
                    <i aria-label={s.done ? 'Done' : undefined} />
                  </li>
                ))}
              </ol>
              <Link href={c.progress.cta.href} className="tlink">{c.progress.cta.label} <span aria-hidden="true">→</span></Link>
            </div>
            {news.length > 0 && (
              <div>
                <h3 className="now-h">{c.newsroomHead.title}</h3>
                <ol className="ledger is-news">
                  {news.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/newsroom/${s.slug}`}>
                        <span className="ledger-when">{s.date}</span>
                        <b>{s.what}</b>
                        <span className="ledger-go" aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ol>
                <Link href={c.newsroomHead.viewAllHref!} className="tlink">{c.newsroomHead.viewAllLabel} <span aria-hidden="true">→</span></Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 6 · The letter, then the story's one action. */}
      <section className="sec letter">
        <Rule />
        <figure className="sec-in letter-in">
          <blockquote><p className="letter-text">{c.founderLetter.quote}</p></blockquote>
          <figcaption className="by"><span aria-hidden="true" />{sentence(c.founderLetter.label)}</figcaption>
          <Link href={c.founderLetter.ctaHref} className="tlink letter-go">{c.founderLetter.ctaLabel} <span aria-hidden="true">→</span></Link>
          <SatinMark className="letter-mark" />
        </figure>
        <div className="sec-in end">
          <Link href={main.href} className="btn solid end-go">{main.label} <span className="arr" aria-hidden="true">→</span></Link>
        </div>
        <div className="rule is-foot is-end" aria-hidden="true"><span className="lbl">{Lockup}</span><span className="lbl">{BIO}</span></div>
      </section>
    </div>
  );
}
