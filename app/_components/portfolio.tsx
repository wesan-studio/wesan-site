import Image from 'next/image';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Icon } from './icons';
import type { PortfolioItem } from '@/lib/portfolio';
import type { ProductLink } from '@/lib/content';

const LINK_ICON: Record<ProductLink['kind'], 'apple' | 'googleplay' | 'instagram' | 'ext'> = {
  appstore: 'apple', play: 'googleplay', testflight: 'apple', instagram: 'instagram', web: 'ext',
};

const accentStyle = (item: PortfolioItem) => (item.accent ? ({ '--p': item.accent } as CSSProperties) : undefined);

/** The app icon when there is one; otherwise the first letter on the product's own colour. */
export function ProductMark({ item, size = 44 }: { item: PortfolioItem; size?: number }) {
  if (item.icon) {
    return <Image unoptimized src={item.icon} alt="" width={size} height={size} className="p-mark" style={{ width: size, height: size }} />;
  }
  return (
    <span className="p-mark p-mark-letter" style={{ width: size, height: size, fontSize: size * 0.42, ...accentStyle(item) }} aria-hidden="true">
      {item.name.charAt(0)}
    </span>
  );
}

export function StatusPill({ item }: { item: PortfolioItem }) {
  return <span className={`p-status is-${item.status}`}>{item.statusLabel}</span>;
}

/** Store and site links as small buttons; social accounts are left to the product page. */
export function StoreLinks({ item }: { item: PortfolioItem }) {
  const links = item.links.filter((l) => l.kind !== 'instagram');
  if (links.length === 0) return null;
  return (
    <ul className="p-links" aria-label={`${item.name} links`}>
      {links.map((l) => (
        <li key={l.href}>
          <a href={l.href} target="_blank" rel="noopener noreferrer">
            <Icon name={LINK_ICON[l.kind]} size={13} />
            {l.kind === 'appstore' ? 'App Store' : l.kind === 'play' ? 'Google Play' : l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** One product in the catalogue: its colour edge, mark, name, line, status and where to get it. */
export function ProductRow({ item }: { item: PortfolioItem }) {
  return (
    <li className="p-row" style={accentStyle(item)}>
      <Link href={item.href} className="p-row-main">
        <ProductMark item={item} />
        <span className="p-row-text">
          <span className="p-name">{item.name}</span>
          <span className="p-line">{item.line}</span>
        </span>
      </Link>
      <div className="p-row-side">
        <StoreLinks item={item} />
        <StatusPill item={item} />
      </div>
    </li>
  );
}

/** Games as a store shelf: icon, name, line, status and store buttons. */
export function GameShelf({ items }: { items: PortfolioItem[] }) {
  return (
    <ul className="game-shelf">
      {items.map((item) => (
        <li key={item.slug} className="game-tile" style={accentStyle(item)}>
          <Link href={item.href} className="game-tile-main">
            <ProductMark item={item} size={64} />
            <span className="game-tile-name">{item.name}</span>
            <span className="game-tile-line">{item.line}</span>
          </Link>
          <div className="game-tile-foot">
            <StatusPill item={item} />
            <StoreLinks item={item} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Short principles as a quiet list: title on the left, sentence beside it. */
export function Principles({ items }: { items: [string, string][] }) {
  return (
    <dl className="principles">
      {items.map(([h, b]) => (
        <div key={h}>
          <dt>{h.charAt(0) + h.slice(1).toLowerCase()}</dt>
          <dd>{b}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Real screens of the apps in one staggered row: the portfolio seen, not listed. */
export function ScreensWall({ items }: { items: PortfolioItem[] }) {
  const shown = items.filter((i) => i.screen);
  return (
    <ul className="screens-wall" aria-label="Product screens">
      {shown.map((item) => (
        <li key={item.slug} style={accentStyle(item)}>
          <Link href={item.href} className="screen-card">
            <span className="screen-frame">
              <Image unoptimized src={item.screen!} alt={`${item.name} on a phone`} width={240} height={520} loading="lazy" />
            </span>
            <span className="screen-name"><ProductMark item={item} size={22} /> {item.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
