import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHead } from './_components/page-head';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PageHead
      label="Not found"
      title="This sheet is not in the set."
      lede="The page may have moved, or the link was mistyped. Start again from the index."
    >
      <Link href="/" className="btn solid">Back to home <span className="arr">→</span></Link>
      <Link href="/sitemap" className="btn">View sitemap</Link>
    </PageHead>
  );
}
