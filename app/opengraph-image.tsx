import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Wesan · Practical AI, useful software';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// The portfolio's blades, in the products' own colours.
const BLADES = ['#0593c6', '#2b4bff', '#2b4a50', '#fa403f', '#22c55e', '#7b9fee', '#c8f43a', '#12b3a0', '#f0803c'];

// The Wesan mark, inlined: ImageResponse fetches no files on its own.
const MARK = `data:image/svg+xml;base64,${readFileSync(join(process.cwd(), 'public/brand/mark-ivory.svg')).toString('base64')}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px', background: '#091113', color: '#f6f1e6', position: 'relative' }}>
        <div style={{ position: 'absolute', left: 660, top: 0, display: 'flex', gap: 12 }}>
          {BLADES.map((color, i) => (
            <div key={color} style={{ width: i === 0 ? 220 : 44, height: 250, background: color, borderRadius: '40px 4px 40px 4px', transform: 'skewX(-17.7deg)' }} />
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, fontSize: 30, letterSpacing: 6, fontWeight: 600 }}>
          <img src={MARK} width={72} height={40} alt="" />
          WESAN
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 76, lineHeight: 1.02, fontWeight: 600, letterSpacing: -1, maxWidth: 900 }}>
            Practical AI. Useful software. Built around your work.
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 28, color: '#959b98' }}>Meltir · Levios AI · London</div>
        </div>
      </div>
    ),
    size,
  );
}
