'use client';

import { useState } from 'react';
import Link from 'next/link';
import { BladeCut } from '../_components/blades';
import { PageHead } from '../_components/page-head';
import type { Division, NewsItem, NewsroomIndexContent } from '@/lib/content';
import { newsBlade } from '@/lib/news';
import { label } from '@/lib/text';

export function NewsroomClient({ c, items }: { c: NewsroomIndexContent; items: NewsItem[] }) {
  const [filter, setFilter] = useState<'ALL' | Division>('ALL');
  const shown = filter === 'ALL' ? items : items.filter((i) => i.who === filter);

  return (
    <>
      <PageHead title={c.head.title} lede={c.head.sub}>
        <div className="seg" role="group" aria-label="Show releases from">
          {c.filters.map((k) => (
            <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k as 'ALL' | Division)}>{label(k)}</button>
          ))}
        </div>
      </PageHead>

      <section className="ps">
        <div className="container">
          {shown.length === 0 && <p className="lead">Nothing published here yet.</p>}
          <ol className="releases">
            {shown.map((it) => {
              const blade = newsBlade(it.slug);
              return (
                <li key={it.slug}>
                  <Link href={`/newsroom/${it.slug}`}>
                    <span className="release-cut" aria-hidden="true">
                      {blade ? <BladeCut slug={blade} /> : <span className="blade-cut"><span className="brand-mark full" /></span>}
                    </span>
                    <span className="release-copy">
                      <span className="release-meta">{it.date}, {label(it.who)}</span>
                      <b>{it.what}</b>
                      <span>{it.lede}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </>
  );
}
