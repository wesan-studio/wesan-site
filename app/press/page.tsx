import Link from 'next/link';
import { PageHead, Section, Terms } from '../_components/page-head';
import { getContent } from '@/lib/content';
import { label } from '@/lib/text';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/press', 'Press', 'Press kit for Wesan: boilerplate, facts, logos and contacts.');

interface Logo { label: string; file: string; href?: string; fg: string; bg: string; markOnly: boolean }
interface TypeDef { fam: string; use: string; sample: string; cssFam: string }
interface Boiler { len: string; body: string }

interface PressContent {
  head: { num: string; label: string; title: string; sub: string };
  contactLabel: string;
  logosHead: { num: string; label: string; title: string };
  logos: Logo[];
  colorsHead: { num: string; label: string; title: string };
  colors: [string, string, string, string][];
  typeHead: { num: string; label: string; title: string };
  typography: TypeDef[];
  boilerplateHead: { num: string; label: string; title: string };
  boilerplate: Boiler[];
  factsEyebrow: string;
  factsLeft: [string, string][];
  factsRight: [string, string][];
}

// The mark is the Wesan W, painted through a CSS mask so the colour follows the card.
function Mark({ color, size }: { color: string; size: number }) {
  return <span className="brand-mark full" style={{ width: size * 1.25, height: size, background: color }} aria-hidden="true" />;
}

function Lockup({ color, size }: { color: string; size: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <Mark color={color} size={size + 14} />
      <span style={{ fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 600, letterSpacing: '0.06em', color, textTransform: 'uppercase' }}>Wesan</span>
    </div>
  );
}

export default async function PressPage() {
  const c = ((await getContent()).pages.press as unknown) as PressContent;

  return (
    <>
      <PageHead title={c.head.title} lede={c.head.sub}>
        <Link href="/contact?topic=press#write" className="btn solid">{c.contactLabel}</Link>
      </PageHead>

      <Section title={c.logosHead.title}>
        <ul className="plates">
          {c.logos.map((p) => (
            <li key={p.label}>
              <div className="plate" style={{ background: p.bg }}>{p.markOnly ? <Mark color={p.fg} size={64} /> : <Lockup color={p.fg} size={20} />}</div>
              <b>{label(p.label.replace(' · ', ', '))}</b>
              {p.href ? <a href={p.href} download className="text-link">Download SVG</a> : <span>{p.file}</span>}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={c.colorsHead.title} band>
        <ul className="plates">
          {c.colors.map(([name, hex, bg]) => (
            <li key={name}>
              <div className="plate" style={{ background: bg }} />
              <b>{label(name)}</b>
              <span>{hex}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={c.typeHead.title}>
        <ul className="plates is-wide">
          {c.typography.map((t) => (
            <li key={t.fam}>
              <div className="plate is-type" style={{ fontFamily: t.cssFam }}>{t.sample}</div>
              <b>{t.fam}</b>
              <span>{label(t.use.replace(' · ', ', '))}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={c.boilerplateHead.title} band>
        <Terms items={c.boilerplate.map((b) => [label(b.len), b.body] as const)} />
      </Section>

      <Section title={label(c.factsEyebrow)}>
        <Terms items={[...c.factsLeft, ...c.factsRight].map(([k, v]) => [k === k.toUpperCase() ? label(k) : k, v] as const)} />
      </Section>
    </>
  );
}
