import Image from 'next/image';
import Link from 'next/link';
import { DetailHero, sentence } from './detail-hero';
import { PRODUCT_SCENE } from './dither-shader';
import { renderBlock } from './blocks';
import { Icon } from './icons';
import { WesanjsArchitecture } from './wesanjs-architecture';
import type { ProductLink, ProductPage } from '@/lib/content';
import { desktopFor, screensFor } from '@/lib/portfolio';

/* A product whose idea is a system rather than a screen gets a drawn explainer in place of the figure. */
const EXPLAINER: Record<string, React.ReactNode> = { wesanjs: <WesanjsArchitecture /> };

const LINK_ICON: Partial<Record<ProductLink['kind'], 'instagram' | 'ext'>> = { instagram: 'instagram' };

function External({ l, className }: { l: ProductLink; className?: string }) {
  return (
    <a href={l.href} target="_blank" rel="noopener noreferrer" className={className}>
      <Icon name={LINK_ICON[l.kind] ?? 'ext'} size={14} /> {l.label}
    </a>
  );
}

/** Product page for both divisions: prose on the left, facts and links on the right. */
export function ProductDetail({ p, back }: { p: ProductPage; back: { href: string; label: string } }) {
  const links = p.links ?? [];
  // Store and site links are the actions; social accounts sit in the side panel only.
  const actions = links.filter((l) => l.kind !== 'instagram');
  const meta = [p.meta, sentence(p.status)];

  return (
    <>
      <DetailHero
        back={back}
        meta={meta}
        title={p.title}
        lede={p.lede}
        figure={EXPLAINER[p.slug] ? undefined : { scene: PRODUCT_SCENE[p.slug] ?? 'orbit', seed: p.slug.length }}
        screens={screensFor(p.slug)}
        desktop={desktopFor(p.slug)}
        mark={p.icon ? <Image unoptimized src={p.icon} alt="" width={64} height={64} className="p-mark" /> : undefined}
      >
        {actions.length > 0 && actions.map((l, i) => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={`btn${i === 0 ? ' solid' : ''}`}>
            {l.label} <span className="arr">→</span>
          </a>
        ))}
      </DetailHero>

      {EXPLAINER[p.slug]}

      <div className="product-layout">
        <article className="read product-main">
          {p.body.map((b, i) => renderBlock(b, i))}

          {p.features && p.features.length > 0 && (
            <section className="feature-list" aria-label={`${p.name} features`}>
              {p.features.map((f) => (
                <div key={f.title} className="feature">
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </section>
          )}

          <ul className="link-list">
            {p.continue.links.map((l) => (
              <li key={l.href + l.label}>
                {l.href.startsWith('/') ? (
                  <Link href={l.href}>{l.label.replace(/ →$/, '')}<span className="m">→</span></Link>
                ) : (
                  <a href={l.href} target="_blank" rel="noopener noreferrer">{l.label.replace(/ →$/, '')}<span className="m">→</span></a>
                )}
              </li>
            ))}
          </ul>
        </article>

        <aside className="product-aside">
          {p.facts && p.facts.length > 0 && (
            <dl className="product-facts">
              {p.facts.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          )}
          {links.length > 0 && (
            <ul className="product-links">
              {links.map((l) => <li key={l.href}><External l={l} /></li>)}
            </ul>
          )}
        </aside>
      </div>
    </>
  );
}
