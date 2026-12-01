'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { BladeFilm } from './blade-film';
import type { PortfolioItem } from '@/lib/portfolio';

/** A product without an icon of its own carries the studio's. */
const icon = (item: PortfolioItem) => item.icon ?? '/brand/apple-touch-icon.png';

/**
 * The portfolio cut into the blades of the W: the same slant and the same two rounded corners as the
 * mark. One is always open and plays its film; the others carry their icon and name, and pointing at or
 * tabbing to one hands it the room. Where the row is too narrow for that it scrolls and all stand open.
 */
export function Blades({ items, label = 'Products' }: { items: PortfolioItem[]; label?: string }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="blades" aria-label={label} style={{ '--n': items.length } as CSSProperties}>
      {items.map((item, i) => (
        <li
          key={item.slug}
          className="blade"
          data-open={i === open || undefined}
          style={{ '--i': i, ...(item.accent ? { '--p': item.accent } : null) } as CSSProperties}
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(i); }}
        >
          <Link href={item.href} className="blade-link" aria-label={`${item.name}, ${item.statusLabel}`} onFocus={() => setOpen(i)}>
            <BladeCut slug={item.slug} eager={i === 0} film={i === open ? 'play' : 'wait'}>
              <span className="blade-face" aria-hidden="true">
                <Image unoptimized src={icon(item)} alt="" width={56} height={56} />
                <b>{item.name}</b>
              </span>
            </BladeCut>
            <span className="blade-text" aria-hidden="true">
              <Image unoptimized className="blade-icon" src={icon(item)} alt="" width={40} height={40} />
              <span className="blade-name">{item.name}</span>
              <span className="blade-line">{item.line}</span>
              <span className="blade-status">{item.statusLabel}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** One blade with a product's picture, straightened inside the slant. The picture is the film's first frame. */
export function BladeCut({ slug, eager = false, film, children }: { slug: string; eager?: boolean; film?: 'play' | 'wait'; children?: ReactNode }) {
  return (
    <span className="blade-cut">
      <Image unoptimized className="blade-art" src={`/blades/${slug}.webp`} alt="" width={1440} height={800} preload={eager} />
      {film && <BladeFilm slug={slug} open={film === 'play'} />}
      {children}
    </span>
  );
}
