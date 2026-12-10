import Link from 'next/link';
import { PageHead } from '../_components/page-head';
import { getAllResearchMeta } from '@/lib/research';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/research', 'Research', 'Internal research notes on brand positioning, product competition, and market timing.');

export default async function ResearchIndex() {
  const items = await getAllResearchMeta();

  return (
    <>
      <PageHead
        title="What we read before we wrote the rest of this site."
        lede="Two reports - one on Wesan's brand positioning, one on Dante's competitive landscape. Not marketing. Working notes, kept honest, dated, with sources at the end."
      />
      <section className="ps">
        <div className="container">
          <ol className="news has-lede">
            {items.map((it) => (
              <li key={it.slug}>
                <Link href={`/research/${it.slug}`}><span>{it.date}</span><b>{it.title}</b><em>{it.topic}</em></Link>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
