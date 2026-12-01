'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import type { PortfolioItem } from '@/lib/portfolio';

/**
 * The portfolio cut into the blades of the W: the same slant and the same two rounded corners as the
 * mark. One is always open; pointing at or tabbing to another hands it the room. On a phone the row
 * scrolls and every blade stands open.
 */
export function Blades({ items, label = 'Products' }: { items: PortfolioItem[]; label?: string }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="blades" aria-label={label}>
      {items.map((item, i) => (
        <li
          key={item.slug}
          className="blade"
          data-open={i === open || undefined}
          style={{ '--i': i, ...(item.accent ? { '--p': item.accent } : null) } as CSSProperties}
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(i); }}
        >
          <Link href={item.href} className="blade-link" aria-label={`${item.name}, ${item.statusLabel}`} onFocus={() => setOpen(i)}>
            <BladeCut slug={item.slug} eager={i === 0} />
            <span className="blade-text" aria-hidden="true">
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

/** One blade with a product's picture, straightened inside the slant. */
export function BladeCut({ slug, eager = false }: { slug: string; eager?: boolean }) {
  return (
    <span className="blade-cut">
      <Image unoptimized className="blade-art" src={`/blades/${slug}.webp`} alt="" width={900} height={1200} preload={eager} />
    </span>
  );
}
