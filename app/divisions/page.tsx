import Link from 'next/link';
import { Blades } from '../_components/blades';
import { PageHead } from '../_components/page-head';
import { getContent } from '@/lib/content';
import { getPortfolio } from '@/lib/portfolio';
import { sentence } from '@/lib/text';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/divisions', 'Divisions', 'How Wesan is organised: Software in build today, a Studio with games live on the App Store.');

interface DivRow {
  spine: string;
  title: string;
  desc: string;
  cta: { href: string; label: string };
}

interface DivisionsContent {
  head: { title: string; sub: string };
  rows: DivRow[];
  closing: { body: string };
}

export default async function DivisionsPage() {
  const c = ((await getContent()).pages.divisions as unknown) as DivisionsContent;
  const portfolio = await getPortfolio();

  return (
    <>
      <PageHead title={c.head.title} lede={c.head.sub} />
      {c.rows.map((row) => {
        const items = portfolio.filter((p) => p.division === row.title.toLowerCase());
        return (
          <section key={row.spine} className="ps dv">
            <div className="container dv-copy">
              <h2 className="h-1">{row.title}</h2>
              <div>
                <p className="dv-desc">{row.desc}</p>
                <Link href={row.cta.href} className="btn">{sentence(row.cta.label)}</Link>
              </div>
            </div>
            {items.length > 0 && <Blades items={items} label={row.title} />}
          </section>
        );
      })}
      <section className="ps"><div className="container"><p className="pull">{c.closing.body}</p></div></section>
    </>
  );
}
