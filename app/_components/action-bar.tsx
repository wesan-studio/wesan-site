'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

/**
 * The page's one action, kept within reach: a slim bar along the foot of the screen that comes up once the
 * hero has scrolled away and goes down when the footer arrives, where the same links are. Desktop only
 * (home.css); on a phone it would cover the words.
 */
export function ActionBar({ label, href, line }: { label: string; href: string; line: string }) {
  const [heroGone, setHeroGone] = useState(false);
  const [footIn, setFootIn] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.hero');
    const foot = document.querySelector('footer');
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setHeroGone(!e.isIntersecting);
        if (e.target === foot) setFootIn(e.isIntersecting);
      }
    });
    if (hero) io.observe(hero);
    if (foot) io.observe(foot);
    return () => io.disconnect();
  }, []);

  const shown = heroGone && !footIn;
  return (
    <div className="action-bar" data-shown={shown || undefined} aria-hidden={!shown}>
      <span className="lbl action-line">{line}</span>
      <Link href={href} className="action-go" tabIndex={shown ? 0 : -1}>{label} <span aria-hidden="true">→</span></Link>
    </div>
  );
}
