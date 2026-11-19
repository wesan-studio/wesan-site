'use client';

import Link from 'next/link';
import { useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { ProductMark, StatusPill, StoreLinks } from './portfolio';
import type { PortfolioItem } from '@/lib/portfolio';

export interface ExplorerGroup { name: string; href: string; items: PortfolioItem[] }

const tint = (item: PortfolioItem) => (item.accent ? ({ '--p': item.accent } as CSSProperties) : undefined);

/**
 * The whole portfolio in one place: pick a product on the left, read what it is, see its screens,
 * facts and where to get it on the right, without leaving the page. Tabs follow the WAI-ARIA
 * pattern with automatic activation; every panel is rendered, so the content is there for search
 * and for readers without JavaScript, and hidden panels only load their pictures once opened.
 */
export function Explorer({ groups, initial }: { groups: ExplorerGroup[]; initial: string }) {
  const items = groups.flatMap((g) => g.items);
  const [active, setActive] = useState(initial);
  const tabs = useRef(new Map<string, HTMLButtonElement>());

  const select = (slug: string) => {
    setActive(slug);
    tabs.current.get(slug)?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const i = items.findIndex((p) => p.slug === active);
    const next = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: items.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(items[(next + items.length) % items.length].slug);
  };

  return (
    <div className="explorer">
      <div className="ex-list" role="tablist" aria-label="Products" aria-orientation="vertical" onKeyDown={onKey}>
        {groups.map((g) => (
          <div key={g.name} className="ex-group" role="presentation">
            <p className="ex-group-name" role="presentation">{g.name}</p>
            {g.items.map((item) => {
              const on = item.slug === active;
              return (
                <button
                  key={item.slug}
                  ref={(el) => { if (el) tabs.current.set(item.slug, el); }}
                  type="button"
                  role="tab"
                  id={`ex-tab-${item.slug}`}
                  aria-selected={on}
                  aria-controls={`ex-panel-${item.slug}`}
                  tabIndex={on ? 0 : -1}
                  className="ex-tab"
                  style={tint(item)}
                  onClick={() => setActive(item.slug)}
                >
                  <ProductMark item={item} size={28} />
                  <span className="ex-tab-name">{item.name}</span>
                  <span className={`ex-tab-status is-${item.status}`}>{item.statusLabel}</span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {items.map((item) => (
        <section
          key={item.slug}
          id={`ex-panel-${item.slug}`}
          role="tabpanel"
          aria-labelledby={`ex-tab-${item.slug}`}
          hidden={item.slug !== active}
          className="ex-panel"
          style={tint(item)}
        >
          <Panel item={item} />
        </section>
      ))}
    </div>
  );
}

function Panel({ item }: { item: PortfolioItem }) {
  return (
    <>
      <header className="ex-head">
        <ProductMark item={item} size={56} />
        <div className="ex-title">
          <h3>{item.name}</h3>
          <p>{item.line}</p>
        </div>
        <StatusPill item={item} />
      </header>
      <p className="ex-lede">{item.lede}</p>

      {item.screens.length > 0 ? (
        <ul className="ex-screens" aria-label={`${item.name} screens`}>
          {item.screens.map((s) => (
            <li key={s.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.alt} loading="lazy" decoding="async" width={s.width} height={s.height} />
            </li>
          ))}
        </ul>
      ) : item.cover ? (
        <div className="ex-cover">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={item.cover.src} alt={item.cover.alt} loading="lazy" decoding="async" />
        </div>
      ) : null}

      <div className="ex-body">
        {item.features.length > 0 && (
          <ul className="ex-features">
            {item.features.slice(0, 4).map((f) => (
              <li key={f.title}>
                <h4>{f.title}</h4>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        )}
        {item.facts.length > 0 && (
          <dl className="ex-facts">
            {item.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      <footer className="ex-foot">
        <StoreLinks item={item} />
        <Link href={item.href} className="text-link">More about {item.name} →</Link>
      </footer>
    </>
  );
}
