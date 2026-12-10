import { PageHead, Section, Table, Terms } from '../_components/page-head';
import { getContent } from '@/lib/content';
import { label } from '@/lib/text';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/trust', 'Trust & security', 'What is true today about how Wesan handles data and security, who else handles it for each product, and what comes next.');

interface TrustContent {
  head: { title: string; sub: string };
  tags: { label: string }[];
  todayHead: { title: string };
  today: [string, string][];
  gapsHead: { title: string };
  gaps: [string, string, string][];
  subprocessorsHead: { title: string };
  subprocessors: [string, string, string, string][];
  subprocessorsFooter: string;
  vulnBlock: { title: string; body: string; safe: string };
}

export default async function TrustPage() {
  const c = ((await getContent()).pages.trust as unknown) as TrustContent;

  return (
    <>
      <PageHead title={c.head.title} lede={c.head.sub} meta={c.tags.map((t) => label(t.label.replace(' · ', ', '))).join('. ')} />

      <Section title={c.todayHead.title}>
        <Terms items={c.today.map(([h, b]) => [label(h), b] as const)} />
      </Section>

      <Section title={c.gapsHead.title} band>
        <Terms items={c.gaps.map(([h, b, status]) => [label(h.replace(' · ', ', ')), b, label(status)] as const)} />
      </Section>

      <Section title={c.subprocessorsHead.title} lede={c.subprocessorsFooter}>
        {c.subprocessors.length > 0 && (
          <Table label={c.subprocessorsHead.title} head={['Product', 'Provider', 'What for', 'Data']} rows={c.subprocessors} />
        )}
      </Section>

      <Section title={c.vulnBlock.title} band>
        <p className="lead" dangerouslySetInnerHTML={{ __html: c.vulnBlock.body }} />
        <div className="ph-actions"><a href="/contact?topic=security#write" className="btn solid">Report a vulnerability</a></div>
        <p className="fine">{c.vulnBlock.safe}</p>
      </Section>
    </>
  );
}
