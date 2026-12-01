'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState, type CSSProperties, type ReactNode, type TransitionEvent } from 'react';
import { BladeFilm } from './blade-film';
import type { PortfolioItem } from '@/lib/portfolio';

/** A product without an icon of its own carries the studio's. */
const icon = (item: PortfolioItem) => item.icon ?? '/brand/apple-touch-icon.png';

/** How many blades share a line where one line cannot hold them all (blade.css). */
const LINE = 5;

/** Brings a blade that has just opened to the middle of a row that scrolls. */
function center(e: TransitionEvent<HTMLElement>) {
  const blade = e.currentTarget, row = blade.closest('.blades');
  if (e.propertyName !== 'flex-basis' || blade.dataset.open === undefined || !row || row.scrollWidth <= row.clientWidth) return;
  row.scrollTo({ left: blade.offsetLeft - (row.clientWidth - blade.offsetWidth) / 2, behavior: 'smooth' });
}

/**
 * The portfolio cut into the blades of the W: the same slant and the same two rounded corners as the
 * mark. One is always open and plays its film; the others carry their icon and name, and pointing at,
 * tapping or tabbing to one hands it the room. A tap opens first and follows the link the second time.
 */
export function Blades({ items, label = 'Products' }: { items: PortfolioItem[]; label?: string }) {
  const [open, setOpen] = useState(0);
  const wasOpen = useRef(false);
  const lines = Array.from({ length: Math.ceil(items.length / LINE) }, (_, n) => items.slice(n * LINE, (n + 1) * LINE));
  return (
    <div className="blades" role="list" aria-label={label}>
      {lines.map((line, n) => (
        <div key={line[0].slug} className="blade-row" role="presentation">
          {line.map((item, k) => {
            const i = n * LINE + k;
            return (
              <div
                key={item.slug}
                role="listitem"
                className="blade"
                data-open={i === open || undefined}
                style={{ '--i': i, ...(item.accent ? { '--p': item.accent } : null) } as CSSProperties}
                onPointerEnter={(e) => { if (e.pointerType === 'mouse') setOpen(i); }}
                onTransitionEnd={center}
              >
                <Link
                  href={item.href}
                  className="blade-link"
                  aria-label={`${item.name}, ${item.statusLabel}`}
                  onFocus={() => setOpen(i)}
                  onPointerDown={(e) => { wasOpen.current = e.pointerType === 'mouse' || i === open; }}
                  // detail is 0 for the keyboard, which opened the blade when it focused it.
                  onClick={(e) => { if (e.detail > 0 && !wasOpen.current) { e.preventDefault(); setOpen(i); } }}
                >
                  <BladeCut slug={item.slug} eager={i === 0} film={i === open ? 'play' : 'wait'}>
                    <span className="blade-face" aria-hidden="true">
                      <Image unoptimized src={icon(item)} alt="" width={56} height={56} />
                      <b>{item.name}</b>
                    </span>
                  </BladeCut>
                  <span className="blade-text" aria-hidden="true">
                    <span className="blade-name">{item.name}</span>
                    <span className="blade-line">{item.line}</span>
                    <span className="blade-status">{item.statusLabel}</span>
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      ))}
    </div>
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
