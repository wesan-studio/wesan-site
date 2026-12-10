import Link from 'next/link';
import { renderBlock } from '../_components/blocks';
import { PageHead } from '../_components/page-head';
import { SatinMark } from '../_components/satin-mark';
import { getContent } from '@/lib/content';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/mission', 'Mission', 'What Wesan means when it says it builds for the next century.');

export default async function MissionPage() {
  const c = (await getContent()).pages.mission;

  return (
    <>
      <PageHead title={c.title} figure={<SatinMark />} />
      <section className="ps">
        <div className="container">
          <article className="prose is-long">{c.body.map((b, i) => renderBlock(b, i))}</article>
          <ul className="onward">
            {c.continue.links.map((l) => (
              <li key={l.href + l.label}><Link href={l.href}>{l.label.replace(/ →$/, '')}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
