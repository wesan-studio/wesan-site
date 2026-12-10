import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getAllResearchMeta, getResearchContent, getResearchMeta, getResearchSlugs } from '@/lib/research';
import { pageMeta } from '@/lib/meta';

export async function generateStaticParams() {
  const slugs = await getResearchSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const meta = await getResearchMeta(slug);
  if (!meta) return { title: 'Research note not found' };
  return pageMeta(`/research/${meta.slug}`, `${meta.title} · Research`, meta.topic);
}

export default async function ResearchPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const md = await getResearchContent(slug);
  if (!md) notFound();

  const others = (await getAllResearchMeta()).filter((m) => m.slug !== slug);

  return (
    <>
      <section className="ps rs">
        <div className="container">
          <Link href="/research" className="ph-back">Research</Link>
          <article className="research-prose prose is-long">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{md}</ReactMarkdown>
          </article>
          {others.length > 0 && (
            <>
              <h2 className="h-3 onward-head">Other research</h2>
              <ul className="onward">
                {others.map((o) => <li key={o.slug}><Link href={`/research/${o.slug}`}>{o.title}</Link></li>)}
              </ul>
            </>
          )}
        </div>
      </section>
    </>
  );
}
