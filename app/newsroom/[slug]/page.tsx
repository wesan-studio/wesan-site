import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHead } from '../../_components/page-head';
import { SatinMark } from '../../_components/satin-mark';
import { getContent, getNewsItem, getNewsItems, staticContent } from '@/lib/content';
import { newsBlade } from '@/lib/news';
import { screensFor } from '@/lib/portfolio';
import { label, sentence } from '@/lib/text';
import { pageMeta } from '@/lib/meta';

export function generateStaticParams() {
  return staticContent.collections.newsroom.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const it = await getNewsItem(slug);
  if (!it) return { title: 'Release not found' };
  return pageMeta(`/newsroom/${it.slug}`, it.what, it.lede);
}

export default async function ReleasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const it = await getNewsItem(slug);
  if (!it) notFound();

  const items = await getNewsItems();
  const labels = (await getContent()).pages.newsroomDetail;
  const idx = items.findIndex((x) => x.slug === it.slug);
  const prev = idx < items.length - 1 ? items[idx + 1] : null;
  const next = idx > 0 ? items[idx - 1] : null;

  // A release about a product shows that product's screens; the rest carry the mark.
  const blade = newsBlade(it.slug);
  const shots = blade ? screensFor(blade).slice(0, 2) : [];

  return (
    <>
      <PageHead
        back={{ href: '/newsroom', label: 'Newsroom' }}
        label="Release"
        title={it.what}
        lede={it.lede}
        meta={`${it.date}, ${label(it.who)}`}
        floats={shots.map((s, i) => ({ ...s, ...[{ x: 24, y: 10, h: 86, r: -3, z: 2 }, { x: 60, y: 0, h: 92, r: 3, z: 1 }][i] }))}
        figure={shots.length ? undefined : <SatinMark />}
      />

      <section className="ps">
        <div className="container">
          <article className="prose is-long">
            {it.body.map((block, i) => renderBlock(block, i))}
            {it.contact && <p className="fine">{sentence(labels.pressLabel)}: <a href="/contact?topic=press#write">write to us</a></p>}
          </article>

          {it.links && it.links.length > 0 && (
            <>
              <h2 className="h-3 onward-head">{sentence(labels.relatedLabel)}</h2>
              <ul className="onward">
                {it.links.map((l) => (
                  <li key={l.href}>
                    {l.href.startsWith('/')
                      ? <Link href={l.href}>{l.label}</Link>
                      : <a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">{l.label}</a>}
                  </li>
                ))}
              </ul>
            </>
          )}

          <nav className="pager" aria-label="More releases">
            {prev ? <Link href={`/newsroom/${prev.slug}`}><span>Older, {prev.date}</span><b>{prev.what}</b></Link> : <span />}
            {next ? <Link href={`/newsroom/${next.slug}`} className="next"><span>Newer, {next.date}</span><b>{next.what}</b></Link> : <span />}
          </nav>
        </div>
      </section>
    </>
  );
}

function renderBlock(block: { kind: string; content: string | string[] }, i: number) {
  switch (block.kind) {
    case 'h':
      return <h2 key={i}>{block.content as string}</h2>;
    case 'p':
      return <p key={i}>{block.content as string}</p>;
    case 'quote':
      return <blockquote key={i}>&ldquo;{block.content as string}&rdquo;</blockquote>;
    case 'list':
      return <ul key={i}>{(block.content as string[]).map((line, j) => <li key={j}>{line}</li>)}</ul>;
    default:
      return null;
  }
}
