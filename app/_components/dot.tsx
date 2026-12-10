import type { ReactNode } from 'react';

/**
 * A headline that ends on a period in the product's colour (--p) or Wesan's (--dot). A title that already
 * ends on one has it coloured; one that ends on a letter or a figure gets it, hidden from screen readers so
 * the words read as written. Anything else (a question, a quote, markup) stays as it is.
 */
export function Dot({ children }: { children: ReactNode }) {
  if (typeof children !== 'string') return children;
  const text = children.trimEnd();
  if (text.endsWith('.') && !text.endsWith('..')) return <>{text.slice(0, -1)}<i className="dot">.</i></>;
  if (/[\p{L}\p{N}]$/u.test(text)) return <>{text}<i className="dot" aria-hidden="true">.</i></>;
  return text;
}
