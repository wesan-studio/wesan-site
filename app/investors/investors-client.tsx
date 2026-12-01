'use client';

import { ContactForm } from '../_components/contact-form';
import { PageHead, Section, Table, Terms } from '../_components/page-head';
import { label } from '@/lib/text';

export interface InvestorsContent {
  head: { num: string; label: string; title: string; sub: string };
  structure: [string, string][];
  capTableEyebrow: string;
  capTable: [string, string, string, string][];
  capTableFooter: string;
  principlesHead: { num: string; label: string; title: string };
  principles: [string, string][];
  faqHead: { num: string; label: string; title: string };
  faq: [string, string][];
}

export function InvestorsClient({ c }: { c: InvestorsContent }) {
  return (
    <>
      <PageHead title={c.head.title} lede={c.head.sub} />

      <Section>
        <Terms items={c.structure.map(([h, b]) => [label(h), b] as const)} />
      </Section>

      <Section title={label(c.capTableEyebrow.replace(' · ', ', '))} band>
        <Table
          label="Capital table"
          head={['Holder', 'Class', 'Share', 'Voting']}
          rows={c.capTable.map(([holder, cls, share, voting]) => [holder === holder.toUpperCase() ? label(holder) : holder, cls.replace(' · ', ', '), share, voting])}
        />
        <p className="fine">{c.capTableFooter.replace(/^\* /, '')}</p>
      </Section>

      <Section title={c.principlesHead.title}>
        <ol className="marked">{c.principles.map(([n, b]) => <li key={n}>{b}</li>)}</ol>
      </Section>

      <Section title={c.faqHead.title} band>
        <div className="faq">
          {c.faq.map(([q, a], i) => (
            <details key={q} open={i === 0}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section title="Start a conversation" lede="A few lines about who you are and what you back. It reaches the founder directly.">
        <ContactForm topic="investors" showTopic={false} />
      </Section>
    </>
  );
}
