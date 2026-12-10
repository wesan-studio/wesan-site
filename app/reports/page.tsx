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
  dates: { title: string; sub: string; events: { when: string; title: string; lede: string; status: string }[] };
  speak: { title: string; body: string; topic: string };
}

// A date already set has its blade filled in the way a planned step has not.
const dated = (when: string) => /^\d/.test(when);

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

      {/* The calendar lives here now: the report is most of what Wesan does in public. */}
      <Section title={c.dates.title} lede={c.dates.sub} id="dates" band>
        <ol className="dates">
          {c.dates.events.map((e) => (
            <li key={e.title} data-done={dated(e.when) || undefined}>
              <i aria-hidden="true" />
              <div>
                <p className="dates-when">{dated(e.when) ? e.when : 'No date yet'}, {label(e.status)}</p>
                <h3 className="h-2">{e.title}</h3>
                <p className="lead">{e.lede}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={c.speak.title} lede={c.speak.body}>
        <a href={`/contact?topic=${c.speak.topic}#write`} className="btn">Write to us</a>
      </Section>
    </>
  );
}
