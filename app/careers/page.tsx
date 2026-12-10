import Link from 'next/link';
import { PageHead } from '../_components/page-head';
import { SatinMark } from '../_components/satin-mark';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/careers', 'Careers', 'Wesan is not hiring yet. Introduce yourself if you want to build long-horizon software with us.');

export default function CareersPage() {
  return (
    <PageHead
      title="We are not hiring yet."
      lede="We open our first roles once Meltir and Levios AI are out. If you want to build long-horizon software with us, introduce yourself: who you are, and two things you have built."
      figure={<SatinMark />}
    >
      <Link href="/contact?topic=general#write" className="btn solid">Introduce yourself</Link>
    </PageHead>
  );
}
