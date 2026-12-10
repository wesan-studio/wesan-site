import Link from 'next/link';
import { PageHead, Section, Table, Terms } from '../_components/page-head';
import { getContent } from '@/lib/content';
import { label } from '@/lib/text';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/reports', 'Field reports', "Every April, each Wesan division publishes what worked, what didn't and what it spent.");

interface ReportsContent {
  head: { title: string; sub: string };
  missionQuote: string;
  structureHead: { title: string };
  structure: [string, string, string][];
  archiveHead: { title: string; sub: string };
  archive: [string, string, string, string, string, string][];
  subscribeBlock: { title: string; body: string };
}

export default async function ReportsPage() {
  const c = ((await getContent()).pages.reports as unknown) as ReportsContent;

  return (
    <>
      <PageHead title={c.head.title} lede={c.head.sub} />

      <Section title={c.structureHead.title}>
        <Terms items={c.structure.map(([, h, b]) => [label(h), b] as const)} />
      </Section>

      <Section title={c.archiveHead.title} lede={c.archiveHead.sub} band>
        <Table
          label={c.archiveHead.title}
          head={['Year', 'Division', 'Due', 'Status']}
          rows={c.archive.map(([year, division, due, , status]) => [year, label(division.replace(' · ', ', ')), label(due), label(status.replace(' · ', ', '))])}
        />
      </Section>

      <Section title={c.subscribeBlock.title} lede={c.subscribeBlock.body}>
        <Link href="/newsroom" className="btn">Newsroom</Link>
      </Section>
    </>
  );
}
