import Link from 'next/link';
import { PageHead, Section } from '../_components/page-head';
import { getContent } from '@/lib/content';
import { label } from '@/lib/text';

export const metadata = {
  title: 'Sitemap',
  description: 'Every page on wesan.co.',
};

interface SitemapItem { k: string; l: string; d: string }
interface SitemapContent {
  head: { num: string; label: string; title: string; sub: string };
  groups: { label: string; items: SitemapItem[] }[];
}

export default async function SitemapPage() {
  const c = ((await getContent()).pages.sitemap as unknown) as SitemapContent;

  return (
    <>
      <PageHead title={c.head.title} lede={c.head.sub} />
      {c.groups.map((g) => (
        <Section key={g.label} title={label(g.label.split(' · ')[1] ?? g.label)}>
          <ul className="map">
            {g.items.map((it) => (
              <li key={it.k || 'home'}><Link href={`/${it.k}`}><b>{it.l}</b><span>{it.d}</span></Link></li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
