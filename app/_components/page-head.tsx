import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { Dot } from './dot';
import { Floats, type Float } from './floats';
import { Post } from './post';

interface PageHeadProps {
  title: ReactNode;
  lede?: ReactNode;
  back?: { href: string; label: string };
  /** One mono line over the headline: a product's own line, say. */
  kicker?: ReactNode;
  /** One quiet line over the actions: a date, a status, the platforms. */
  meta?: ReactNode;
  /** Actions. */
  children?: ReactNode;
  /** The satin mark, standing in the upper right of the post. */
  figure?: ReactNode;
  /** Real screens floating over the post, as on the home page. */
  floats?: Float[];
  /** The title is a product name: set at the size of the home page's product posts. */
  name?: boolean;
  /** The product's colour. */
  accent?: string;
  /** The page's own name in the top left corner, after its number; the section's name otherwise. */
  label?: string;
}

/** The opening of every inner page: a full-screen post with the page's texture at full strength, the
    headline at post scale low in the frame, a hairline, the lede and the actions. */
export function PageHead({ title, lede, back, kicker, meta, children, figure, floats, name, accent, label }: PageHeadProps) {
  const cls = ['pg', 'ph', floats?.length ? 'has-floats' : '', figure ? 'has-figure' : '', name ? 'is-name' : ''].filter(Boolean).join(' ');
  return (
    <Post as="header" className={cls} name={label} style={accent ? ({ '--p': accent } as CSSProperties) : undefined}>
      {floats && floats.length > 0 && <Floats items={floats} className="ph-floats" eager />}
      {figure && <div className="ph-figure">{figure}</div>}
      <div className="pg-body">
        {back && <Link href={back.href} className="ph-back mono-link"><span aria-hidden="true">←</span> {back.label}</Link>}
        {kicker && <p className="lbl pg-kick">{kicker}</p>}
        <h1 className="giant ph-title"><Dot>{title}</Dot></h1>
        {(lede || meta || children) && <span className="pg-rule" aria-hidden="true" />}
        <div className="pg-foot">
          {lede && <p className="pg-line ph-lede">{lede}</p>}
          {(meta || children) && (
            <div className="ph-side">
              {meta && <p className="ph-meta lbl">{meta}</p>}
              {children && <div className="ph-actions">{children}</div>}
            </div>
          )}
        </div>
      </div>
    </Post>
  );
}

/** A page section with its heading. */
export function Section({ title, lede, aside, band = false, id, children }: { title?: ReactNode; lede?: ReactNode; aside?: ReactNode; band?: boolean; id?: string; children: ReactNode }) {
  return (
    <section className={`ps${band ? ' is-band' : ''}`} id={id}>
      <div className="container">
        {title && lede ? (
          // A heading with a lede is set as an editorial spread: the heading on the left, the lede in a narrow
          // column on the right, both on the grid.
          <div className="ps-spread">
            <div className="ps-head">
              <h2 className="h-1"><Dot>{title}</Dot></h2>
              {aside}
            </div>
            <p className="lead ps-lede">{lede}</p>
          </div>
        ) : (
          <>
            {title && (
              <div className="ps-head">
                <h2 className="h-1"><Dot>{title}</Dot></h2>
                {aside}
              </div>
            )}
            {lede && <p className="lead ps-lede">{lede}</p>}
          </>
        )}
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
