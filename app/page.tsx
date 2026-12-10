import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { ActionBar } from './_components/action-bar';
import { Dot } from './_components/dot';
import { Floats, type Float } from './_components/floats';
import { Ground } from './_components/ground';
import { Measured } from './_components/measured';
import { Reveal } from './_components/reveal';
import { SatinMark } from './_components/satin-mark';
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

/* The products with a section of their own. Each lays its real screens differently, so the three do not
   read as one template: a desk with phones, a fan on the other side, a straight row. Positions are percent
   of the floats box. */
const FOCUS: { slug: string; layout: 'desk' | 'fan' | 'row'; shots: (slug: string) => Float[] }[] = [
  {
    slug: 'meltir',
    layout: 'desk',
    shots: (slug) => {
      const [desk] = desktopFor(slug);
      const s = screensFor(slug);
      return [
        ...(desk ? [{ ...desk, x: 0, y: 10, h: 58, r: -2, z: 1 }] : []),
        { ...s[1], x: 50, y: 24, h: 76, r: -3.5, z: 3 },
        { ...(s[4] ?? s[0]), x: 75, y: 0, h: 86, r: 3, z: 2 },
      ];
    },
  },
  {
    slug: 'levios-ai',
    layout: 'fan',
    shots: (slug) => {
      const s = screensFor(slug);
      return [
        { ...s[0], x: 0, y: 14, h: 80, r: -4, z: 1 },
        { ...s[2], x: 32, y: 0, h: 94, r: 2, z: 3 },
        { ...s[3], x: 64, y: 18, h: 80, r: 5, z: 2 },
      ];
    },
  },
  {
    slug: 'dante',
    layout: 'row',
    shots: (slug) => {
      const s = screensFor(slug);
      return [
        { ...s[0], x: 2, y: 6, h: 88, r: 0 },
        { ...s[3], x: 36, y: 0, h: 94, r: 0 },
        { ...s[2], x: 70, y: 12, h: 84, r: 0 },
      ];
    },
  },
];

/* The proof row: the last, measured result of each case in lib/measured.ts, with what it was before. */
const PROOF = [
  { slug: 'meltir', value: WAKE_WORD.at(-1)!.text, was: `from ${WAKE_WORD[0].text}`, what: 'Memory while waiting for the wake word' },
  { slug: 'levios-ai', value: REEL.at(-1)!.text, was: `from ${REEL[0].text}`, what: 'Time to a reel preview' },
  { slug: 'dante', value: `${RETRIEVAL.runs.at(-1)!.hit}/${RETRIEVAL.total}`, was: `from ${RETRIEVAL.runs[0].hit}/${RETRIEVAL.total}`, what: 'Questions matched to the right topic' },
  { slug: 'bidbunch', value: BIDS.at(-1)!.text, was: `from ${BIDS[0].text}`, what: 'A bid with 2,000 players, 95th percentile' },
];

/** A hairline the full width of the page with a mono label at each end. With the two long rails it is the
    page's drawing grid: the sections are divided by lines, not put in boxes. */
function Rule({ left, right, className }: { left: ReactNode; right?: ReactNode; className?: string }) {
  return (
    <div className={`rule${className ? ` ${className}` : ''}`} aria-hidden="true">
      <span className="lbl">{left}</span>
      {right && <span className="lbl">{right}</span>}
    </div>
  );
}

const Lockup = <span className="lockup"><span className="brand-mark" />Wesan</span>;

export default async function HomePage() {
  const content = await getContent();
  const c = content.pages.home;
  const software = (content.pages.software as unknown as { products: { slug?: string; name: string; desc: string }[] }).products;
  const descOf = (slug: string) => software.find((p) => (p.slug ?? p.name.toLowerCase()) === slug)?.desc;
  const titleOf = (slug: string) => oneLine(content.collections.products.find((p) => p.slug === slug)?.title ?? '');

  const [portfolio, probes, news] = await Promise.all([getPortfolio(), readServices(), getNewsBySlugs(c.newsroomSlugs)]);
  const bySlug = new Map(portfolio.map((p) => [p.slug, p]));
  const focus = FOCUS.flatMap((f) => (bySlug.has(f.slug) ? [{ ...f, item: bySlug.get(f.slug)! }] : []));
  const rest = portfolio.filter((p) => !focus.some((f) => f.slug === p.slug));
  const rows = ACTIVITY.products.map((p) => ({ slug: p.slug, name: p.name, weekly: p.weekly, accent: bySlug.get(p.slug)?.accent }));
  const up = probes.filter((p) => p.up).length;

  // The hero's first two lines are the headline; the third is its kicker.
  const [lineA, lineB, ...kicker] = c.hero.title.split('\n');
  // Hero, proof, the focus products, quote, portfolio, work, measured, progress, the newsroom when it has
  // news, letter. The statement band carries no number.
  const total = 2 + focus.length + 5 + (news.length > 0 ? 1 : 0) + 1;
  // Each section's number in the run; the ones after the products shift with the product count.
  const at = (i: number) => ({ k: pad(i), of: `${pad(i)} / ${pad(total)}` });
  const after = 2 + focus.length;
  const main = c.hero.ctas.find((x) => x.variant === 'solid') ?? c.hero.ctas[0];
  const nameOf = (slug: string) => bySlug.get(slug)?.name ?? slug;
  const bandShots = focus.flatMap((f) => screensFor(f.slug).slice(0, 2));

  return (
    <div className="home">
      <Ground texture="contours" />

      <section className="hero">
        <Rule left="N° 01 · Wesan" right={content.common.founded} />
        <div className="sec-in hero-in">
          {kicker.length > 0 && <p className="lbl kick">{kicker.join(' ')}</p>}
          <Reveal as="h1" onLoad className="giant hero-title" text={`${lineA}\n${lineB}`} />
          <div className="hero-foot">
            <p className="say">{c.hero.lead}</p>
            <nav className="links" aria-label="Start here">
              {c.hero.ctas.map((cta) => (
                <Link key={cta.href} href={cta.href} className={`mono-link${cta.variant === 'solid' ? ' is-main' : ''}`}>{cta.label} <span aria-hidden="true">→</span></Link>
              ))}
            </nav>
          </div>
        </div>
        <Rule className="is-foot" left={Lockup} right={BIO} />
      </section>

      {(() => {
        const { k, of } = at(2);
        return (
          <section className="sec proof" aria-label="Measured results">
            <Rule left={`N° ${k} · Measured`} right={of} />
            <div className="sec-in proof-in">
              <dl className="proof-row">
                {PROOF.map((f) => (
                  <div key={f.slug} style={accent(bySlug.get(f.slug))}>
                    <dt className="lbl">{nameOf(f.slug)} · {f.what}</dt>
                    <dd className="proof-value">{f.value}</dd>
                    <dd className="lbl proof-was">{f.was}</dd>
                  </div>
                ))}
              </dl>
              <a href="#measured" className="mono-link proof-more">How each was measured <span aria-hidden="true">↓</span></a>
            </div>
          </section>
        );
      })()}

      {focus.map(({ slug, layout, shots, item }, i) => {
        const { k, of } = at(3 + i);
        return (
          <section key={slug} id={slug} className={`sec prod is-${layout}`} style={accent(item)}>
            <Rule left={`N° ${k} · ${item.statusLabel}`} right={of} />
            <div className="sec-in prod-in">
              <div className="prod-copy">
                <p className="lbl kick">{titleOf(slug)}</p>
                <Reveal className="giant prod-name" href={item.href} text={item.name} />
                <p className="say">{descOf(slug)}</p>
                <nav className="links" aria-label={item.name}>
                  <Link href={item.href} className="mono-link is-main">{item.name} <span aria-hidden="true">→</span></Link>
                  {item.links.filter((l) => l.kind !== 'instagram').map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="mono-link">{l.kind === 'appstore' ? 'App Store' : l.kind === 'play' ? 'Google Play' : l.label} <span aria-hidden="true">↗</span></a>
                  ))}
                </nav>
              </div>
              <Floats items={shots(slug)} className="prod-floats" />
            </div>
          </section>
        );
      })}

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

      {(() => {
        const { k, of } = at(after + 1);
        return (
          <section className="sec quote">
            <Rule left={`N° ${k} · Quote`} right={of} />
            <figure className="sec-in quote-in">
              <span className="quote-mark" aria-hidden="true"><i /><i /></span>
              <blockquote><p className="quote-text"><Dot>{c.manifesto.body}</Dot></p></blockquote>
              <figcaption className="lbl by"><span aria-hidden="true" />{c.manifesto.label}</figcaption>
            </figure>
          </section>
        );
      })()}

      {(() => {
        const { k, of } = at(after + 2);
        return (
          <section className="sec" id="products">
            <Rule left={`N° ${k} · Portfolio`} right={of} />
            <div className="sec-in">
              <Reveal className="sec-title" text={sentence(c.marquee.label)} />
              <ol className="index">
                {rest.map((item, i) => {
                  const shot = screensFor(item.slug)[0] ?? item.art;
                  return (
                    <li key={item.slug}>
                      <Link href={item.href} className="ix" style={accent(item)}>
                        <span className="lbl ix-no">{pad(i + 1)} · {item.statusLabel}</span>
                        <span className="ix-name"><Dot>{item.name}</Dot></span>
                        <span className="ix-line">{titleOf(item.slug)}</span>
                        <span className="lbl ix-meta">{item.line}</span>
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
        );
      })()}

      {(() => {
        const { k, of } = at(after + 3);
        return (
          <section className="sec" id="work">
            <Rule left={`N° ${k} · Work`} right={of} />
            <div className="sec-in">
              <Reveal className="sec-title" text="Half a year of work" />
              <div className="sec-body"><WorkWeeks weeks={ACTIVITY.weeks} rows={rows} /></div>
              <div className="services lbl">
                <p>{up} of {probes.length} services answering</p>
                <ul>{probes.map((s) => <li key={s.host}>{s.host} <b>{s.up ? `${s.ms} ms` : 'no answer'}</b></li>)}</ul>
              </div>
            </div>
          </section>
        );
      })()}

      {(() => {
        const { k, of } = at(after + 4);
        return (
          <section className="sec is-lit" id="measured">
            <Rule left={`N° ${k} · Measured`} right={of} />
            <div className="sec-in">
              <Reveal className="sec-title" text="Measured" />
              <div className="sec-body"><Measured names={Object.fromEntries(portfolio.map((x) => [x.slug, x.name]))} /></div>
            </div>
          </section>
        );
      })()}

      {(() => {
        const { k, of } = at(after + 5);
        return (
          <section className="sec" id="progress">
            <Rule left={`N° ${k} · Progress`} right={of} />
            <div className="sec-in split">
              <div className="split-head">
                <Reveal className="sec-title" text={c.progress.title} />
                <p className="say split-lede">{c.progress.focus}</p>
                <Link href={c.progress.cta.href} className="mono-link is-main">{c.progress.cta.label} <span aria-hidden="true">→</span></Link>
              </div>
              <ol className="ledger">
                {c.progress.steps.map((s, i) => (
                  <li key={s.when + s.what} data-done={s.done || undefined}>
                    <span className="lbl">{pad(i + 1)} · {s.when}</span>
                    <b>{s.what}</b>
                    <i aria-label={s.done ? 'Done' : undefined} />
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      })()}

      {news.length > 0 && (() => {
        const { k, of } = at(after + 6);
        return (
          <section className="sec">
            <Rule left={`N° ${k} · Newsroom`} right={of} />
            <div className="sec-in split">
              <div className="split-head">
                <Reveal className="sec-title" text={c.newsroomHead.title ?? ""} />
                <Link href={c.newsroomHead.viewAllHref!} className="mono-link is-main">{c.newsroomHead.viewAllLabel} <span aria-hidden="true">→</span></Link>
              </div>
              <ol className="ledger is-news">
                {news.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/newsroom/${s.slug}`}>
                      <span className="lbl">{s.date}</span>
                      <b>{s.what}</b>
                      <span className="ledger-go" aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      })()}

      {(() => {
        const { k, of } = at(total);
        return (
          <section className="sec letter">
            <Rule left={`N° ${k} · Letter`} right={of} />
            <figure className="sec-in letter-in">
              <blockquote><p className="letter-text">{c.founderLetter.quote}</p></blockquote>
              <figcaption className="lbl by"><span aria-hidden="true" />{c.founderLetter.label}</figcaption>
              <Link href={c.founderLetter.ctaHref} className="mono-link is-main letter-go">{c.founderLetter.ctaLabel} <span aria-hidden="true">→</span></Link>
              <SatinMark className="letter-mark" />
            </figure>
            <Rule className="is-foot is-end" left={Lockup} right={BIO} />
          </section>
        );
      })()}

      <ActionBar label={main.label} href={main.href} line={BIO} />
    </div>
  );
}
