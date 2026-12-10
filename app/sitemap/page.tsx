import Link from 'next/link';
import { PageHead, Section } from '../_components/page-head';
import { getContent } from '@/lib/content';
import { pageMeta } from '@/lib/meta';
import { siteMap } from '@/lib/site-map';

export const metadata = pageMeta('/sitemap', 'Sitemap', 'Every page on wesan.co.');

interface SitemapContent { head: { title: string; sub: string } }

export default async function SitemapPage() {
  const c = ((await getContent()).pages.sitemap as unknown) as SitemapContent;
  const groups = await siteMap();
  const count = groups.reduce((n, g) => n + g.entries.length, 0);

  return (
    <>
      <PageHead title={c.head.title} lede={`${count} pages. ${c.head.sub}`} />
      {groups.map((g) => (
        <Section key={g.name} title={g.name}>
          <ul className="map">
            {g.entries.map((e) => (
              <li key={e.path}><Link href={e.path}><b>{e.name}</b><span>{e.note}</span></Link></li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
