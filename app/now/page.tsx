import { PageHead, Section, Terms } from '../_components/page-head';
import { getContent } from '@/lib/content';
import { label } from '@/lib/text';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/now', 'Now', 'What the founder of Wesan is working on this month.');

export default async function NowPage() {
  const c = (await getContent()).pages.now;

  return (
    <>
      <PageHead title={c.lead} meta={c.tags.map((t) => label(t.label.replace(' · ', ', '))).join('. ')} />

      <Section title={c.thisMonth.heading}>
        <ol className="marked">{c.thisMonth.items.map((it) => <li key={it.n}>{it.text}</li>)}</ol>
      </Section>

      <Section title={c.divisions.heading} band>
        <Terms items={c.divisions.cards.map((d) => [label(d.label), d.body] as const)} />
      </Section>

      <Section title={c.onMyMind.heading}>
        <p className="pull">{c.onMyMind.body}</p>
        <p className="fine">{c.sign.replace(/^- /, '').replaceAll(' · ', ', ')}. <span dangerouslySetInnerHTML={{ __html: c.convention }} /></p>
      </Section>
    </>
  );
}
