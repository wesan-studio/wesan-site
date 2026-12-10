import Link from 'next/link';
import { PageHead, Section } from '../_components/page-head';
import { getContent } from '@/lib/content';
import { getPortfolio } from '@/lib/portfolio';
import { sentence } from '@/lib/text';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/divisions', 'Divisions', 'How Wesan is organised: Software for the apps and tools, Studio for the games, each product under its own name.');

interface DivRow {
  title: string;
  desc: string;
  cta: { href: string; label: string };
}

interface DivisionsContent {
  head: { title: string; sub: string };
  rows: DivRow[];
}

/** A short index: each division, its line and its products, each one a link. */
export default async function DivisionsPage() {
  const c = ((await getContent()).pages.divisions as unknown) as DivisionsContent;
  const portfolio = await getPortfolio();

  return (
    <>
      <PageHead title={c.head.title} lede={c.head.sub} />
      {c.rows.map((row, i) => (
        <Section key={row.title} title={row.title} lede={row.desc} band={i % 2 === 1}>
          <ul className="map">
            {portfolio.filter((p) => p.division === row.title.toLowerCase()).map((p) => (
              <li key={p.slug}><Link href={p.href}><b>{p.name}</b><span>{p.statusLabel} · {p.line}</span></Link></li>
            ))}
          </ul>
          <p className="dv-more"><Link href={row.cta.href} className="btn">{sentence(row.cta.label)}</Link></p>
        </Section>
      ))}
    </>
  );
}
