'use client';

/*
 * The studio's games as a momentum rail, after KokonutUI's Carousel Cards ("Momentum Rail",
 * @dorianbaffier, MIT, https://github.com/kokonut-labs/kokonutui), rebuilt on this site's own CSS
 * instead of Tailwind. Flick with the mouse: the release velocity projects an end point, a critically
 * damped spring settles on the nearest card and the ends rubber-band. Scroll position drives a
 * cover-flow depth, picture parallax and the centred card's details through CSS scroll-driven
 * animations (globals.css, "Studio rail"). Touch and wheel scroll natively.
 */

import Image from 'next/image';
import { Dot } from './dot';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { ProductMark, StoreLinks } from './portfolio';
import type { PortfolioItem } from '@/lib/portfolio';

const STIFFNESS = 170;
const DAMPING = 26; // about 2·√170: critically damped, so it settles on the card without a bounce
const DECELERATION = 0.997; // per millisecond, the rate a native list uses
const DRAG_THRESHOLD = 4;

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
const rubber = (over: number, size: number) => Math.sign(over) * (1 - 1 / ((Math.abs(over) * 0.55) / size + 1)) * size;
const maxScroll = (el: HTMLElement) => el.scrollWidth - el.clientWidth;

/** Where the scroller must stand for each card to sit in the middle. */
function snapPoints(scroller: HTMLElement, track: HTMLElement) {
  const max = maxScroll(scroller);
  return Array.from(track.children, (child) => {
    const card = child as HTMLElement;
    return clamp(track.offsetLeft + card.offsetLeft + card.offsetWidth / 2 - scroller.clientWidth / 2, 0, max);
  });
}

function nearest(points: number[], pos: number) {
  let best = 0;
  for (let i = 1; i < points.length; i++) if (Math.abs(points[i] - pos) < Math.abs(points[best] - pos)) best = i;
  return best;
}

type Sample = { t: number; x: number };

/** Release velocity in px/ms from the last 100 ms; a pause before letting go means no flick. */
function releaseVelocity(samples: Sample[], now: number) {
  const first = samples[0];
  const last = samples.at(-1) ?? first;
  const dt = last.t - first.t;
  return dt <= 0 || now - last.t > 60 ? 0 : -(last.x - first.x) / dt;
}

interface RailState {
  mode: 'idle' | 'pressing' | 'dragging' | 'spring';
  pointerId: number; startX: number; startPos: number; pos: number; vel: number; target: number;
  samples: Sample[]; raf: number; last: number; suppressClick: boolean; caught: boolean;
}

function useMomentumRail(scrollerRef: RefObject<HTMLElement | null>, trackRef: RefObject<HTMLUListElement | null>, onIndex: (i: number) => void) {
  const state = useRef<RailState>({ mode: 'idle', pointerId: -1, startX: 0, startPos: 0, pos: 0, vel: 0, target: 0, samples: [], raf: 0, last: 0, suppressClick: false, caught: false });
  const onIndexRef = useRef(onIndex);
  useEffect(() => { onIndexRef.current = onIndex; }, [onIndex]);

  // The in-range part of a position scrolls natively; the rest is a damped translate (the rubber band).
  const apply = useCallback((pos: number) => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;
    const inRange = clamp(pos, 0, maxScroll(scroller));
    scroller.scrollLeft = inRange;
    const over = pos - inRange;
    track.style.transform = Math.abs(over) > 0.1 ? `translate3d(${(-rubber(over, scroller.clientWidth)).toFixed(2)}px,0,0)` : '';
  }, [scrollerRef, trackRef]);

  // Native snapping is off while the script owns the position.
  const setFree = useCallback((free: boolean) => {
    if (scrollerRef.current) scrollerRef.current.dataset.free = String(free);
  }, [scrollerRef]);

  const springTo = useCallback((target: number, velocity: number) => {
    const s = state.current;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    cancelAnimationFrame(s.raf);
    if (s.mode === 'idle') s.pos = scroller.scrollLeft;
    s.target = target;
    s.vel = velocity;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      s.mode = 'idle';
      s.pos = target;
      apply(target);
      setFree(false);
      return;
    }
    s.mode = 'spring';
    setFree(true);
    s.last = performance.now();
    const step = (now: number) => {
      const dt = Math.min((now - s.last) / 1000, 1 / 30);
      s.last = now;
      // Semi-implicit Euler in four substeps keeps the spring stable at any frame rate.
      for (let i = 0; i < 4; i++) {
        s.vel += (-STIFFNESS * (s.pos - s.target) - DAMPING * s.vel) * (dt / 4);
        s.pos += s.vel * (dt / 4);
      }
      if (Math.abs(s.pos - s.target) < 0.5 && Math.abs(s.vel) < 8) {
        s.pos = s.target; s.vel = 0; s.mode = 'idle';
        apply(s.target);
        setFree(false);
        return;
      }
      apply(s.pos);
      s.raf = requestAnimationFrame(step);
    };
    s.raf = requestAnimationFrame(step);
  }, [apply, scrollerRef, setFree]);

  const goTo = useCallback((index: number) => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;
    const points = snapPoints(scroller, track);
    const s = state.current;
    springTo(points[clamp(index, 0, points.length - 1)], s.mode === 'spring' ? s.vel : 0);
  }, [scrollerRef, springTo, trackRef]);

  const currentIndex = useCallback(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return 0;
    const s = state.current;
    return nearest(snapPoints(scroller, track), s.mode === 'spring' ? s.target : scroller.scrollLeft);
  }, [scrollerRef, trackRef]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;
    const s = state.current;
    let scrollRaf = 0;

    const onScroll = () => {
      cancelAnimationFrame(scrollRaf);
      scrollRaf = requestAnimationFrame(() => onIndexRef.current(nearest(snapPoints(scroller, track), scroller.scrollLeft)));
    };
    const suppressNextClick = () => { s.suppressClick = true; setTimeout(() => { s.suppressClick = false; }, 0); };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      cancelAnimationFrame(s.raf);
      // Catching a moving rail keeps its position, overshoot included.
      s.caught = s.mode === 'spring';
      s.pos = s.caught ? s.pos : scroller.scrollLeft;
      s.mode = 'pressing';
      s.pointerId = e.pointerId;
      s.startX = e.clientX;
      s.startPos = s.pos;
      s.samples = [{ t: e.timeStamp, x: e.clientX }];
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerId !== s.pointerId) return;
      const dx = e.clientX - s.startX;
      if (s.mode === 'pressing' && Math.abs(dx) > DRAG_THRESHOLD) {
        s.mode = 'dragging';
        scroller.setPointerCapture(e.pointerId);
        scroller.dataset.dragging = 'true';
        setFree(true);
      }
      if (s.mode !== 'dragging') return;
      s.pos = s.startPos - dx;
      apply(s.pos);
      s.samples.push({ t: e.timeStamp, x: e.clientX });
      while (s.samples.length > 2 && e.timeStamp - s.samples[0].t > 100) s.samples.shift();
    };
    const onRelease = (e: PointerEvent) => {
      if (e.pointerId !== s.pointerId) return;
      s.pointerId = -1;
      if (s.mode !== 'dragging') {
        if (s.caught) {
          // A rail stopped mid-flight settles on the nearest card; the stopping tap opens nothing.
          suppressNextClick();
          const points = snapPoints(scroller, track);
          springTo(points[nearest(points, s.pos)], 0);
          return;
        }
        s.mode = 'idle';
        setFree(false);
        return;
      }
      scroller.dataset.dragging = 'false';
      suppressNextClick();
      const v = releaseVelocity(s.samples, e.timeStamp);
      const points = snapPoints(scroller, track);
      springTo(points[nearest(points, s.pos + (v * DECELERATION) / (1 - DECELERATION))], v * 1000);
    };
    // A drag that ends over a card does not follow its link.
    const onClickCapture = (e: MouseEvent) => {
      if (!s.suppressClick) return;
      e.preventDefault();
      e.stopPropagation();
      s.suppressClick = false;
    };
    // Wheel or touch takes over from a running spring.
    const onNativeInput = () => {
      if (s.mode !== 'spring') return;
      cancelAnimationFrame(s.raf);
      s.mode = 'idle';
      apply(clamp(s.pos, 0, maxScroll(scroller)));
      setFree(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target !== scroller) return;
      const index = nearest(snapPoints(scroller, track), s.mode === 'spring' ? s.target : scroller.scrollLeft);
      const next = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: track.children.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      goTo(next);
    };

    scroller.addEventListener('keydown', onKeyDown);
    scroller.addEventListener('scroll', onScroll, { passive: true });
    scroller.addEventListener('pointerdown', onPointerDown);
    scroller.addEventListener('pointermove', onPointerMove);
    scroller.addEventListener('pointerup', onRelease);
    scroller.addEventListener('pointercancel', onRelease);
    scroller.addEventListener('lostpointercapture', onRelease);
    scroller.addEventListener('click', onClickCapture, true);
    scroller.addEventListener('wheel', onNativeInput, { passive: true });
    scroller.addEventListener('touchstart', onNativeInput, { passive: true });
    return () => {
      cancelAnimationFrame(scrollRaf);
      cancelAnimationFrame(s.raf);
      scroller.removeEventListener('keydown', onKeyDown);
      scroller.removeEventListener('scroll', onScroll);
      scroller.removeEventListener('pointerdown', onPointerDown);
      scroller.removeEventListener('pointermove', onPointerMove);
      scroller.removeEventListener('pointerup', onRelease);
      scroller.removeEventListener('pointercancel', onRelease);
      scroller.removeEventListener('lostpointercapture', onRelease);
      scroller.removeEventListener('click', onClickCapture, true);
      scroller.removeEventListener('wheel', onNativeInput);
      scroller.removeEventListener('touchstart', onNativeInput);
    };
  }, [apply, goTo, scrollerRef, setFree, springTo, trackRef]);

  return { goTo, currentIndex };
}

function RailCard({ item }: { item: PortfolioItem }) {
  return (
    <li className="rail-card" style={item.accent ? ({ '--p': item.accent } as CSSProperties) : undefined}>
      <div className="rail-tilt">
        <div className="rail-media">
          {item.art && (
            <div className="rail-layer">
              <Image unoptimized src={item.art.src} alt={item.art.alt} width={640} height={800} draggable={false} />
            </div>
          )}
          <span className={`rail-badge is-${item.status}`}>{item.statusLabel}</span>
        </div>
        <div className="rail-body">
          <ProductMark item={item} size={40} />
          <div className="rail-text">
            {/* The link is stretched over the card; the store buttons sit above it. */}
            <h3><Link href={item.href} className="rail-link" draggable={false}>{item.name}</Link></h3>
            <p>{item.line}</p>
          </div>
        </div>
        <div className="rail-details"><StoreLinks item={item} /></div>
      </div>
    </li>
  );
}

export function GameRail({ items, title, lead, more }: { items: PortfolioItem[]; title: string; lead: string; more: { href: string; label: string } }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(Math.floor(items.length / 2));
  const { goTo, currentIndex } = useMomentumRail(scrollerRef, trackRef, setActive);

  // Open on the middle game, so the rail is full on both sides from the first frame.
  useEffect(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (scroller && track) scroller.scrollLeft = snapPoints(scroller, track)[Math.floor(items.length / 2)] ?? 0;
  }, [items.length]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="rail" role="region" aria-label={title} aria-roledescription="carousel">
      <div className="container rail-head">
        <div>
          <h2 className="h-1"><Dot>{title}</Dot></h2>
          <p className="lead">{lead}</p>
        </div>
        <div className="rail-controls">
          <span className="rail-count" aria-live="polite">
            <span className="sr-only">Game </span>{pad(active + 1)}<span aria-hidden="true"> / </span><span className="sr-only"> of </span>{pad(items.length)}
          </span>
          {/* aria-disabled rather than disabled at the ends, so focus stays on the button. */}
          <button type="button" className="rail-arrow" aria-label="Previous game" aria-disabled={active === 0} onClick={() => goTo(currentIndex() - 1)}>←</button>
          <button type="button" className="rail-arrow" aria-label="Next game" aria-disabled={active === items.length - 1} onClick={() => goTo(currentIndex() + 1)}>→</button>
          <Link href={more.href} className="text-link">{more.label} →</Link>
        </div>
      </div>
      <div ref={scrollerRef} className="rail-scroller" tabIndex={0} aria-label={`${title}, use the arrow keys to move`}>
        <ul ref={trackRef} className="rail-track">
          {items.map((item) => <RailCard key={item.slug} item={item} />)}
        </ul>
      </div>
    </div>
  );
}
