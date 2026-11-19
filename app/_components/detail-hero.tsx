import Link from 'next/link';
import type { ReactNode } from 'react';
import { DitherStill } from './dither';
import type { Scene } from './dither-shader';

const DIVISION_SCENE: Record<string, Scene> = { SOFTWARE: 'orbit', STUDIO: 'swell', INDUSTRIES: 'ridges' };

export function sceneForDivision(division: string): Scene {
  return DIVISION_SCENE[division.toUpperCase()] ?? 'horizon';
}

interface DetailHeroProps {
  back?: { href: string; label: string };
  title: string;
  meta?: string[];
  lede?: ReactNode;
  /** Optional picture under the header; text never sits on top of it. */
  figure?: { scene: Scene; seed?: number };
  /** The product's own screens; shown in place of the figure when there are any. */
  screens?: { src: string; alt: string; width: number; height: number }[];
  /** Desktop captures, shown wide above the phones. */
  desktop?: { src: string; alt: string; width: number; height: number }[];
  /** Product icon shown beside the meta line. */
  mark?: ReactNode;
  children?: ReactNode;
}

export function DetailHero({ back, title, meta, lede, figure, screens, desktop, mark, children }: DetailHeroProps) {
  return (
    <header className="detail">
      <div className="read-col">
        {back && <Link href={back.href} className="back-link">{back.label}</Link>}
        {mark && <div className="detail-mark">{mark}</div>}
        {meta && meta.length > 0 && (
          <p className="detail-meta">
            {meta.map((m, i) => (
              <span key={m}>{i > 0 && <span className="sep" aria-hidden="true">·</span>}{m}</span>
            ))}
          </p>
        )}
        <h1 className="detail-title">{title}</h1>
        {lede && <p className="detail-lede">{lede}</p>}
        {children && <div className="detail-actions">{children}</div>}
      </div>
      {desktop && desktop.length > 0 && (
        <ul className="detail-desktop" aria-label="Desktop screens">
          {desktop.map((s, i) => (
            <li key={s.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
            </li>
          ))}
        </ul>
      )}
      {screens && screens.length > 0 ? (
        <ul className="detail-screens" aria-label="Screens">
          {screens.map((s, i) => (
            <li key={s.src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading={i < 2 ? 'eager' : 'lazy'} decoding="async" />
            </li>
          ))}
        </ul>
      ) : figure && (
        <div className="detail-figure">
          <DitherStill scene={figure.scene} seed={figure.seed ?? 3} cell={2} gain={0.75} />
        </div>
      )}
    </header>
  );
}

/** Sentence-cases labels that arrive in all caps from content. */
export function sentence(label: string) {
  const s = label.toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}
