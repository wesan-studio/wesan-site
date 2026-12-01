'use client';

import { useState } from 'react';
import { PageHead } from '../_components/page-head';

export interface LegalDoc { title: string; updated: string; body: [string, string][] }
export interface LegalContent {
  head: { num: string; label: string; title: string; sub: string };
  tabs: [string, string][];
  docs: Record<string, LegalDoc>;
  footer: string;
}

export function LegalClient({ c }: { c: LegalContent }) {
  const [tab, setTab] = useState<string>(c.tabs[0][0]);
  const doc = c.docs[tab];

  return (
    <>
      <PageHead title={c.head.title} lede={c.head.sub}>
        <div className="seg" role="group" aria-label="Document">
          {c.tabs.map(([k, l]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}>{l}</button>)}
        </div>
      </PageHead>

      <section className="ps">
        <div className="container">
          <h2 className="h-1">{doc.title}</h2>
          <p className="fine">Last updated {doc.updated}</p>
          <article className="prose is-long">
            {doc.body.map(([h, p], i) => (
              <section key={i}>
                <h3>{h}</h3>
                <p style={{ whiteSpace: 'pre-wrap' }}>{p}</p>
              </section>
            ))}
          </article>
          <p className="fine" dangerouslySetInnerHTML={{ __html: c.footer }} />
        </div>
      </section>
    </>
  );
}
