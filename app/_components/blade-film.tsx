'use client';

import { useEffect, useRef } from 'react';

/** Below this the row scrolls and every blade stands open (blade.css). */
const ROW_SCROLLS = '(max-width: 1000px)';

/** Long enough that a pointer crossing the row does not download every film it passes. */
const SETTLE_MS = 180;

/**
 * The product's film over its first frame. Nothing is downloaded until it has to play: the open blade
 * plays while it is on screen, and where every blade stands open, the one in the middle.
 * Reduced motion and data saving keep the picture.
 */
export function BladeFilm({ slug, open }: { slug: string; open: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    const blade = video.closest('.blade');
    const row = blade !== null && matchMedia(ROW_SCROLLS).matches;
    if (still || saving || (!open && !row)) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        // play() rejects when a pause or an autoplay policy wins; the picture is already there.
        if (entry.isIntersecting) timer = setTimeout(() => void video.play().catch(() => {}), SETTLE_MS);
        else video.pause();
      },
      // A strip down the middle a little wider than the gap, so one blade is always on it.
      { rootMargin: row ? '0px -49%' : '0px' },
    );
    observer.observe(blade ?? video);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      video.pause();
    };
  }, [open]);

  return <video ref={ref} className="blade-art" src={`/blades/${slug}.mp4`} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />;
}
