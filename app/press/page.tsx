import Link from 'next/link';
import { PageHead, Section, Terms } from '../_components/page-head';
import { getContent } from '@/lib/content';
import { label } from '@/lib/text';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/press', 'Press', 'Press kit for Wesan: boilerplate, facts, logos and contacts.');

interface Logo { label: string; file: string; href: string; bg: string; wide: boolean }
interface TypeDef { fam: string; use: string; sample: string; cssFam: string; strong?: boolean }
interface Boiler { len: string; body: string }

interface PressContent {
  head: { num: string; label: string; title: string; sub: string };
  contactLabel: string;
  logosHead: { num: string; label: string; title: string };
  logos: Logo[];
  colorsHead: { num: string; label: string; title: string };
  colors: [string, string, string][];
  typeHead: { num: string; label: string; title: string };
  typography: TypeDef[];
  boilerplateHead: { num: string; label: string; title: string };
  boilerplate: Boiler[];
  factsEyebrow: string;
  factsLeft: [string, string][];
  factsRight: [string, string][];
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
              {/* The file itself on a fixed ground, so the card shows what the download is in either theme. */}
              <div className="plate" style={{ background: p.bg }}>
                {/* eslint-disable-next-line @next/next/no-img-element -- an SVG shown as the file it downloads */}
                <img src={p.href} alt="" className={p.wide ? 'plate-word' : 'plate-mark'} />
              </div>
              <b>{label(p.label.replace(' · ', ', '))}</b>
              <a href={p.href} download className="text-link">Download SVG</a>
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
        <ul className="plates is-three">
          {c.typography.map((t) => (
            <li key={t.fam}>
              <div className={`plate is-type${t.strong ? ' is-strong' : ''}`} style={{ fontFamily: t.cssFam }}>{t.sample}</div>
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
