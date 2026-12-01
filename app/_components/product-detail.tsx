import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { BladeCut, Blades } from './blades';
import { renderBlock } from './blocks';
import { Icon } from './icons';
import { CASES } from './measured';
import { PageHead } from './page-head';
import { ProductWeeks } from './product-weeks';
import { Phones, Window } from './screens';
import { WesanjsArchitecture } from './wesanjs-architecture';
import type { ProductLink, ProductPage } from '@/lib/content';
import { desktopFor, getPortfolio, screensFor } from '@/lib/portfolio';
import { sentence } from '@/lib/text';

/* A product whose idea is a system rather than a screen gets a drawn explainer in place of screens. */
const EXPLAINER: Record<string, ReactNode> = { wesanjs: <WesanjsArchitecture /> };

const LINK_ICON: Record<ProductLink['kind'], 'apple' | 'googleplay' | 'instagram' | 'ext'> = {
  appstore: 'apple', play: 'googleplay', testflight: 'apple', instagram: 'instagram', web: 'ext',
};

/** The page of one product, for both divisions. */
export async function ProductDetail({ p, back }: { p: ProductPage; back: { href: string; label: string } }) {
  const portfolio = await getPortfolio();
  const item = portfolio.find((x) => x.slug === p.slug);
  const others = portfolio.filter((x) => x.slug !== p.slug).sort((a, b) => Number(b.division === item?.division) - Number(a.division === item?.division));
  const screens = screensFor(p.slug);
  const desktop = desktopFor(p.slug);
  const links = p.links ?? [];
  // The way back and the product's own site are already on the page; what is left leads on.
  const onward = p.continue.links.filter((l) => l.href !== back.href && !links.some((x) => x.href === l.href));

  return (
    <div className="pd" style={item?.accent ? ({ '--p': item.accent } as CSSProperties) : undefined}>
      <PageHead
        back={back}
        title={p.title}
        lede={p.lede}
        meta={`${p.name}, ${sentence(p.status).toLowerCase()}. ${p.meta.split(' · ').join(', ')}`}
        figure={item && <BladeCut slug={p.slug} eager film="play" />}
      >
        {links.map((l, i) => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={`btn${i === 0 && l.kind !== 'instagram' ? ' solid' : ''}`}>
            <Icon name={LINK_ICON[l.kind]} size={15} /> {l.label}
          </a>
        ))}
      </PageHead>

      {p.facts && p.facts.length > 0 && (
        <div className="container">
          <dl className="pd-facts">
            {p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      )}

      {EXPLAINER[p.slug]}

      {(desktop.length > 0 || screens.length > 0) && (
        <section className="ps pd-screens">
          <div className="container">
            {desktop[0] && <Window screen={desktop[0]} />}
            {screens.length > 0 && <Phones screens={screens} />}
          </div>
        </section>
      )}

      <section className="ps">
        <div className="container pd-words">
          <article className="prose">{p.body.map((b, i) => renderBlock(b, i))}</article>
          {p.features && p.features.length > 0 && (
            <ul className="pd-features" aria-label={`${p.name} features`}>
              {p.features.map((f) => (
                <li key={f.title}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {CASES[p.slug] && (
        <section className="ps is-band"><div className="container">{CASES[p.slug]}</div></section>
      )}

      <section className="ps"><div className="container"><ProductWeeks slug={p.slug} /></div></section>

      <section className="ps pd-more">
        <div className="container">
          <div className="ps-head">
            <h2 className="h-1">More from Wesan</h2>
            <div className="pd-onward">
              {onward.map((l) => {
                const label = l.label.replace(/ →$/, '');
                return l.href.startsWith('/')
                  ? <Link key={l.href} href={l.href} className="text-link">{label} →</Link>
                  : <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-link">{label} →</a>;
              })}
            </div>
          </div>
        </div>
        <Blades items={others} label="More products" />
      </section>
    </div>
  );
}
