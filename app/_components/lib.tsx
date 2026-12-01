import type { CSSProperties, ReactNode } from 'react';
import { DitherStill } from './dither';
import { TONE_SCENE } from './dither-shader';

interface PhotoProps {
  tone?: 'architecture' | 'workstation' | 'stage' | 'industrial' | 'dawn' | 'geology' | 'systems';
  ratio?: string;
  /** Accepted from content but not drawn: pictures carry no figure labels. */
  caption?: ReactNode;
  label?: ReactNode;
  children?: ReactNode;
  style?: CSSProperties;
  className?: string;
  gain?: number;
}

export function Photo({ tone = 'architecture', ratio = '16/9', children, style, className = '', gain = 0.8 }: PhotoProps) {
  const [scene, seed] = TONE_SCENE[tone];
  return (
    <div className={`photo ${className}`} style={{ aspectRatio: ratio, ...style }}>
      <DitherStill scene={scene} seed={seed} gain={gain} />
      {children}
    </div>
  );
}

interface SectionHeadProps {
  /** Kept for content compatibility; the numbered label row is no longer shown. */
  num?: ReactNode;
  label?: ReactNode;
  title: ReactNode;
  sub?: ReactNode;
  align?: 'left' | 'center';
}

export function SectionHead({ title, sub, align = 'left' }: SectionHeadProps) {
  return (
    <header style={{ marginBottom: '32px' }}>
      <div style={{ textAlign: align, maxWidth: align === 'center' ? 720 : 'none', margin: align === 'center' ? '0 auto' : '0' }}>
        <h2 className="h-1" style={{ marginBottom: sub ? '18px' : '0' }}>{title}</h2>
        {sub && <p className="lead" style={{ margin: align === 'center' ? '0 auto' : '0' }}>{sub}</p>}
      </div>
    </header>
  );
}
