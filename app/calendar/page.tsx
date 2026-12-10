import { PageHead, Section } from '../_components/page-head';
import { getContent } from '@/lib/content';
import { label } from '@/lib/text';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/calendar', 'Calendar', 'Public dates from Wesan: releases, talks and the annual field report.');

interface CalendarContent {
  head: { title: string; sub: string };
  events: { when: string; time: string; type: string; title: string; lede: string; status: string }[];
  speakBlock: { title: string; body: string; email: string };
}

export default async function CalendarPage() {
  const c = ((await getContent()).pages.calendar as unknown) as CalendarContent;
  // A date already set has its blade filled in the way a planned step has not.
  const dated = (when: string) => /^\d/.test(when);

  return (
    <>
      <PageHead title={c.head.title} lede={c.head.sub} />
      <Section>
        <ol className="dates">
          {c.events.map((e) => (
            <li key={e.title} data-done={dated(e.when) || undefined}>
              <i aria-hidden="true" />
              <div>
                <p className="dates-when">{dated(e.when) ? e.when : 'No date yet'}, {label(e.status)}</p>
                <h2 className="h-2">{e.title}</h2>
                <p className="lead">{e.lede}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section title={c.speakBlock.title} lede={c.speakBlock.body} band>
        <a href={`/contact?topic=${c.speakBlock.email}#write`} className="btn">Write to us</a>
      </Section>
    </>
  );
}
