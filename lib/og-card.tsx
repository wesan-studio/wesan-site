import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { getProduct } from './content';
import { getPortfolio } from './portfolio';

export const OG_SIZE = { width: 1200, height: 630 };

// The Wesan mark, inlined: ImageResponse fetches no files on its own.
const MARK = `data:image/svg+xml;base64,${readFileSync(join(process.cwd(), 'public/brand/mark-ivory.svg')).toString('base64')}`;

/** A product's share card on the v5 ground: its name with the period in its own colour, its line, the mark. */
export async function productCard(slug: string) {
  const [p, portfolio] = await Promise.all([getProduct(slug), getPortfolio()]);
  const accent = portfolio.find((x) => x.slug === slug)?.accent ?? '#22c55e';
  const name = p?.name ?? 'Wesan';
  const line = p ? p.title.replace(/\s*\n\s*/g, ' ') : 'Practical AI. Useful software.';
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: '#080a0c', color: '#f3f1eb', border: '1px solid rgba(184,189,194,0.42)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 26, letterSpacing: 6, color: 'rgba(243,241,235,0.72)' }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse draws plain img, not next/image */}
          <img src={MARK} width={58} height={32} alt="" />
          WESAN
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 132, lineHeight: 1, fontWeight: 700, letterSpacing: -5 }}>
            {name}<span style={{ color: accent }}>.</span>
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 36, color: '#bfbeba', maxWidth: 1000 }}>{line}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
