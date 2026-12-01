'use client';

import { useEffect, useRef } from 'react';

/** Long enough that a pointer crossing the row does not download every film it passes. */
const SETTLE_MS = 180;

/**
 * The product's film over its first frame. Nothing is downloaded until it has to play: the open blade
 * plays while it is on screen. Reduced motion and data saving keep the picture.
 */
export function BladeFilm({ slug, open }: { slug: string; open: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    if (still || saving || !open) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      // play() rejects when a pause or an autoplay policy wins; the picture is already there.
      if (entry.isIntersecting) timer = setTimeout(() => void video.play().catch(() => {}), SETTLE_MS);
      else video.pause();
    });
    observer.observe(video);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      video.pause();
    };
  }, [open]);

  return <video ref={ref} className="blade-art" src={`/blades/${slug}.mp4`} muted loop playsInline preload="none" tabIndex={-1} aria-hidden="true" />;
}
