'use client';

import { useEffect, useId, useRef } from 'react';
import { MARK_BOX, MARK_PATHS } from '@/lib/mark';

/* The satin across the blades, offset, on the light ground, on the dark one: the stops of
   wesan/docs/logo-material.cjs. */
const SATIN: [number, string, string][] = [
  [0, '#6b8785', '#fffefa'],
  [0.07, '#2f4446', '#f7f0e2'],
  [0.15, '#1a2b2d', '#dccfb4'],
  [0.22, '#0c1719', '#a8946c'],
  [0.31, '#3a5052', '#cdbd9b'],
  [0.375, '#6b8785', '#ffffff'],
  [0.45, '#2c4143', '#f6eedf'],
  [0.53, '#1a2a2c', '#dccfb3'],
  [0.62, '#0b1517', '#a38e65'],
  [0.785, '#6b8785', '#ffffff'],
  [0.85, '#2a3e40', '#f5ecdb'],
  [0.92, '#162426', '#d8c9aa'],
  [0.985, '#0b1517', '#9f8a61'],
];
/* How far the light travels, in the mark's own units, for a pointer going edge to edge. */
const TRAVEL = 260;
const STIFFNESS = 60;
const DAMPING = 2 * Math.sqrt(STIFFNESS);

/** The W in satin. The light lies across the blades and follows the pointer on a spring, so the metal
    has weight; at rest, on touch and under reduced motion it stands still. */
export function SatinMark({ className }: { className?: string }) {
  const id = useId().replace(/:/g, '');
  const svg = useRef<SVGSVGElement>(null);
  const gradient = useRef<SVGLinearGradientElement>(null);

  useEffect(() => {
    const host = svg.current?.closest('section');
    if (!host || !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const s = { at: 0, speed: 0, target: 0, raf: 0, last: 0 };
    const tick = (now: number) => {
      const dt = s.last ? Math.min((now - s.last) / 1000, 1 / 30) : 1 / 60;
      s.last = now;
      s.speed += ((s.target - s.at) * STIFFNESS - s.speed * DAMPING) * dt;
      s.at += s.speed * dt;
      gradient.current?.setAttribute('gradientTransform', `translate(${s.at} 0)`);
      const moving = Math.abs(s.speed) > 0.2 || Math.abs(s.target - s.at) > 0.2;
      s.raf = moving ? requestAnimationFrame(tick) : 0;
      if (!moving) s.last = 0;
    };
    const aim = (target: number) => {
      s.target = target;
      if (!s.raf) s.raf = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      const box = host.getBoundingClientRect();
      aim(((e.clientX - box.left) / box.width - 0.5) * TRAVEL);
    };
    const leave = () => aim(0);
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', leave);
    return () => {
      host.removeEventListener('pointermove', move);
      host.removeEventListener('pointerleave', leave);
      cancelAnimationFrame(s.raf);
    };
  }, []);

  return (
    <svg ref={svg} className={className} viewBox={MARK_BOX} aria-hidden="true">
      <defs>
        <linearGradient ref={gradient} id={id} gradientUnits="userSpaceOnUse" x1="45" y1="327" x2="598" y2="504" spreadMethod="reflect">
          {SATIN.map(([offset, light, dark]) => <stop key={offset} offset={offset} style={{ stopColor: `light-dark(${light}, ${dark})` }} />)}
        </linearGradient>
      </defs>
      {MARK_PATHS.map((d) => <path key={d.length} d={d} fill={`url(#${id})`} />)}
    </svg>
  );
}
