'use client';

import Link from 'next/link';
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ElementType } from 'react';

interface RevealProps {
  /** The heading; a line break in it is kept. */
  text: string;
  as?: ElementType;
  className?: string;
  /** Wrap the words in a link. */
  href?: string;
  /** Play on page load from CSS alone (the hero), instead of when the heading scrolls into view. */
  onLoad?: boolean;
  /** Words set slanted at the W's angle (matched without their punctuation). */
  accent?: string[];
}

interface Word { text: string; br: boolean; line: number }

/* Words, the forced breaks, and the line each sits on as far as the text says (forced breaks only). */
function split(text: string): Word[] {
  return text.split('\n').flatMap((row, line) =>
    row.trim().split(/\s+/).filter(Boolean).map((w, i) => ({ text: w, br: line > 0 && i === 0, line })),
  );
}

/* The last word's period in the accent colour, as Dot does: coloured when written, added when the title
   ends on a letter or a figure (hidden from screen readers). */
function lastWord(w: string) {
  if (w.endsWith('.') && !w.endsWith('..')) return <>{w.slice(0, -1)}<i className="dot">.</i></>;
  if (/[\p{L}\p{N}]$/u.test(w)) return <>{w}<i className="dot" aria-hidden="true">.</i></>;
  return w;
}

/**
 * A big heading that comes in line by line: every word sits in its own clip, and the words of a line rise
 * 0.6em into place together, each line 70ms after the one above. The text is always in the markup and
 * visible: the heading is only held down when script runs, motion is allowed and the heading is still
 * below the screen, so nothing is ever left hidden. The hero plays from CSS on load instead.
 */
export function Reveal({ text, as: Tag = 'h2', className, href, onLoad = false, accent }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const words = split(text);
  const [lines, setLines] = useState<number[] | null>(null);
  const [state, setState] = useState<'armed' | 'in' | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (onLoad || !el || !('IntersectionObserver' in window)) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Already on screen: leave it as it is rather than hide what is being read.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    // The line of each word is where the browser broke the text: group the words by their top.
    const tops = Array.from(el.querySelectorAll<HTMLElement>('.rv-w'), (w) => w.offsetTop);
    const levels = [...new Set(tops)].sort((a, b) => a - b);
    // Once reached it never goes back to held down, whatever order the frame and the observer run in.
    let reached = false;
    const frame = requestAnimationFrame(() => {
      setLines(tops.map((t) => levels.indexOf(t)));
      if (!reached) setState('armed');
    });
    // The root reaches far above the screen, so a heading that a fast scroll carries straight past the view
    // still counts as reached and is never left hidden. It plays once the start position has been on
    // screen for a frame, which it has: it was armed while still below.
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      reached = true;
      setState('in');
    }, { rootMargin: '100000px 0px -12% 0px' });
    io.observe(el);
    return () => { cancelAnimationFrame(frame); io.disconnect(); };
  }, [onLoad]);

  const body = words.map((w, i) => (
    <Fragment key={i}>
      {w.br && <br />}
      {i > 0 && !w.br && ' '}
      <span className="rv-w" style={{ '--l': onLoad ? w.line : lines?.[i] ?? 0 } as CSSProperties}>
        <span className="rv-i">{accent?.includes(w.text.replace(/[^\p{L}\p{N}]/gu, '')) ? <span className="slant">{w.text}</span> : i === words.length - 1 ? lastWord(w.text) : w.text}</span>
      </span>
    </Fragment>
  ));

  return (
    <Tag ref={ref} className={className} data-reveal={onLoad ? 'load' : state ?? undefined}>
      {href ? <Link href={href}>{body}</Link> : body}
    </Tag>
  );
}
