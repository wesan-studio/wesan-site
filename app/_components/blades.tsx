'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, type CSSProperties } from 'react';
import type { PortfolioItem } from '@/lib/portfolio';

export interface Blade {
  item: PortfolioItem;
  /** One short sentence, shown when the blade is open. */
  line: string;
}

/**
 * The portfolio cut into the blades of the W: the same slant and the same two rounded corners as the
 * mark. One is always open; pointing at or tabbing to another hands it the room. On a phone the row
 * scrolls and every blade stands open.
 */
export function Blades({ blades }: { blades: Blade[] }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className="blades" aria-label="Products">
      {blades.map(({ item, line }, i) => (
        <li
          key={item.slug}
          className="blade"
          data-open={i === open || undefined}
          style={{ '--i': i, ...(item.accent ? { '--p': item.accent } : null) } as CSSProperties}
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(i); }}
        >
          <Link href={item.href} className="blade-link" aria-label={`${item.name}, ${item.statusLabel}`} onFocus={() => setOpen(i)}>
            <span className="blade-cut">
              <Image unoptimized className="blade-art" src={`/blades/${item.slug}.webp`} alt="" width={900} height={1200} preload={i === 0} />
            </span>
            <span className="blade-text" aria-hidden="true">
              <span className="blade-name">{item.name}</span>
              <span className="blade-line">{line}</span>
              <span className="blade-status">{item.statusLabel}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
