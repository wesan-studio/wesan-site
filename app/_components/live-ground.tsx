'use client';

import { type ComponentType, type CSSProperties, useEffect, useId, useRef, useState } from 'react';
import type { Texture } from '@/lib/posts';

/*
 * A post's texture, alive. The static AVIF is the poster and the fallback: it paints first, and it is all
 * there is under reduced motion, data saving, on a phone, or without the graphics an engine needs. Only one
 * post runs at a time, the one that fills most of the screen; the engine is fetched when it first wins and
 * unmounted when it loses, so nothing draws off screen. The engines pause on a hidden tab themselves.
 */

type Props = { className?: string; interactive?: boolean } & Record<string, unknown>;
interface Engine { load: () => Promise<{ default: ComponentType<Props> }>; props: Record<string, unknown>; keep: number; strength: number }

/* Which engine draws which texture, set to read like the graded picture. keep is how much of the static
   texture stays under it (its glow and depth; 0 where the engine paints its own floor); strength is the
   opacity of what the engine draws. */
const ENGINES: Partial<Record<Texture, Engine>> = {
  contours: { load: () => import('./live/topo'), props: { interval: 0.07, speed: 0.6, labels: false, seed: 26 }, keep: 0.3, strength: 1 },
  dunes: { load: () => import('./live/flow-field'), props: { density: 0.8, speed: 0.6 }, keep: 0.55, strength: 0.7 },
  silk: { load: () => import('./live/flow-field'), props: { density: 0.6, speed: 0.5 }, keep: 0.55, strength: 0.6 },
  water: { load: () => import('./live/caustics'), props: {}, keep: 0, strength: 1 },
};

/* The election: each live ground reports how much of the screen it fills; the largest share above a fifth
   runs. */
const shares = new Map<string, number>();
const listeners = new Map<string, (on: boolean) => void>();
let winner = '';
function elect() {
  let best = '';
  let top = 0.2;
  for (const [id, share] of shares) if (share > top) { best = id; top = share; }
  if (best === winner) return;
  const previous = winner;
  winner = best;
  listeners.get(previous)?.(false);
  listeners.get(best)?.(true);
}

function allowed() {
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return !saveData && matchMedia('(min-width: 641px) and (prefers-reduced-motion: no-preference)').matches;
}

const THRESHOLDS = Array.from({ length: 11 }, (_, i) => i / 10);

export function LiveGround({ texture, interactive = false }: { texture: Texture; interactive?: boolean }) {
  const engine = ENGINES[texture];
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [Live, setLive] = useState<ComponentType<Props> | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!engine || !el || !allowed()) return;
    listeners.set(id, setOn);
    const io = new IntersectionObserver(([entry]) => {
      shares.set(id, entry.intersectionRect.height / window.innerHeight);
      elect();
    }, { threshold: THRESHOLDS });
    io.observe(el);
    return () => {
      io.disconnect();
      shares.delete(id);
      listeners.delete(id);
      if (winner === id) { winner = ''; elect(); }
    };
  }, [engine, id]);

  useEffect(() => {
    if (!on || !engine || Live) return;
    let cancelled = false;
    engine.load().then((m) => { if (!cancelled) setLive(() => m.default); }, () => {});
    return () => { cancelled = true; };
  }, [on, engine, Live]);

  // The poster gives way only once the engine has drawn; an engine without its graphics (no WebGL 2, say)
  // never shows, and the check gives up after a second.
  useEffect(() => {
    const post = box.current?.closest<HTMLElement>('.post');
    if (!on || !Live || !post || !engine) return;
    let tries = 60;
    let frame = requestAnimationFrame(function check() {
      if (box.current?.querySelector('canvas')?.style.opacity === '1') {
        post.style.setProperty('--keep', String(engine.keep));
        post.dataset.live = '';
      } else if (--tries > 0) frame = requestAnimationFrame(check);
    });
    return () => { cancelAnimationFrame(frame); delete post.dataset.live; };
  }, [on, Live, engine]);

  if (!engine) return null;
  return (
    <div ref={box} className="live" aria-hidden="true" style={{ '--live-strength': engine.strength } as CSSProperties}>
      {on && Live && <Live className="live-root" {...engine.props} interactive={interactive} />}
    </div>
  );
}
