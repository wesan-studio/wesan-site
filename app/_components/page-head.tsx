import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { Dot } from './dot';
import { Post } from './post';

interface PageHeadProps {
  title: ReactNode;
  lede?: ReactNode;
  back?: { href: string; label: string };
  /** One quiet line over the actions: a date, a status, the platforms. */
  meta?: ReactNode;
  /** Actions. */
  children?: ReactNode;
  /** A blade or the mark, standing to the right of the words. */
  figure?: ReactNode;
  /** The product's colour. */
  accent?: string;
}

/** The opening of every inner page: a post with the page's texture, the words, and beside them one figure
    when the page has one. */
export function PageHead({ title, lede, back, meta, children, figure, accent }: PageHeadProps) {
  return (
    <Post as="header" className={`ph${figure ? ' has-figure' : ''}`} numberOnly={!!back} style={accent ? ({ '--p': accent } as CSSProperties) : undefined}>
      <div className="ph-inner">
        <div className="ph-copy">
          {back && <Link href={back.href} className="ph-back">{back.label}</Link>}
          <h1><Dot>{title}</Dot></h1>
          {lede && <p className="ph-lede">{lede}</p>}
          {meta && <p className="ph-meta">{meta}</p>}
          {children && <div className="ph-actions">{children}</div>}
        </div>
        {figure && <div className="ph-figure">{figure}</div>}
      </div>
    </Post>
  );
}

/** A page section with its heading. */
export function Section({ title, lede, aside, band = false, id, children }: { title?: ReactNode; lede?: ReactNode; aside?: ReactNode; band?: boolean; id?: string; children: ReactNode }) {
  return (
    <section className={`ps${band ? ' is-band' : ''}`} id={id}>
      <div className="container">
        {title && (
          <div className="ps-head">
            <h2 className="h-1"><Dot>{title}</Dot></h2>
            {aside}
          </div>
        )}
        {lede && <p className="lead ps-lede">{lede}</p>}
        {children}
      </div>
    </section>
  );
}

/** Terms and what they mean, one hairline each; a third value is a state, set at the end. */
export function Terms({ items }: { items: (readonly [ReactNode, ReactNode] | readonly [ReactNode, ReactNode, ReactNode])[] }) {
  return (
    <dl className="terms">
      {items.map(([term, text, state], i) => (
        <div key={i}>
          <dt>{term}</dt>
          <dd>{text}</dd>
          {state !== undefined && <dd className="terms-state">{state}</dd>}
        </div>
      ))}
    </dl>
  );
}

/** A plain table that scrolls inside itself on a narrow screen. */
export function Table({ head, rows, label }: { head: string[]; rows: ReactNode[][]; label: string }) {
  return (
    <div className="tbl" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}
