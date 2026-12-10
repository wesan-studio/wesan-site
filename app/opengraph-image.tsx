import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Wesan · Practical AI, useful software';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// The Wesan mark, inlined: ImageResponse fetches no files on its own.
const MARK = `data:image/svg+xml;base64,${readFileSync(join(process.cwd(), 'public/brand/mark-ivory.svg')).toString('base64')}`;

/* The share card on the v5 ground: near-black, ivory type, the period in Wesan's green. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: '#080a0c', color: '#f3f1eb', border: '1px solid rgba(184,189,194,0.42)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 26, letterSpacing: 6, color: 'rgba(243,241,235,0.72)' }}>
          <img src={MARK} width={58} height={32} alt="" />
          WESAN
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 96, lineHeight: 1.02, fontWeight: 700, letterSpacing: -3 }}>Practical AI.</div>
          <div style={{ display: 'flex', fontSize: 96, lineHeight: 1.02, fontWeight: 700, letterSpacing: -3 }}>
            Useful software<span style={{ color: '#22c55e' }}>.</span>
          </div>
          <div style={{ display: 'flex', marginTop: 32, fontSize: 30, color: '#bfbeba' }}>Meltir · Levios AI · Dante · London</div>
        </div>
      </div>
    ),
    size,
  );
}
