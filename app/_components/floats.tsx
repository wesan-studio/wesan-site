import Image from 'next/image';
import type { CSSProperties } from 'react';

/** A real product screen placed on a post: x, y and h are percent of the floats box, r is the tilt. */
export interface Float {
  src: string;
  alt: string;
  width: number;
  height: number;
  x: number;
  y: number;
  h: number;
  r: number;
  z?: number;
}

/**
 * Screens floating over a post the way the set's carousels lay them: tilted rounded cards with a hairline
 * and a deep shadow. Height is set from the box, so the cards keep their place whatever the screen width.
 */
export function Floats({ items, className, eager }: { items: Float[]; className?: string; eager?: boolean }) {
  return (
    <div className={`floats${className ? ` ${className}` : ''}`}>
      {items.map((f) => (
        <div
          key={f.src}
          className={`fl${f.width > f.height ? ' is-wide' : ''}`}
          style={{ '--x': f.x, '--y': f.y, '--h': f.h, '--r': `${f.r}deg`, '--ar': `${f.width} / ${f.height}`, zIndex: f.z } as CSSProperties}
        >
          <Image unoptimized src={f.src} alt={f.alt} width={f.width} height={f.height} loading={eager ? 'eager' : 'lazy'} />
        </div>
      ))}
    </div>
  );
}
