import { Blades } from '../_components/blades';
import { PageHead, Section, Table, Terms } from '../_components/page-head';
import { ProductRow } from '../_components/portfolio';
import { getContent } from '@/lib/content';
import { getPortfolio } from '@/lib/portfolio';
import { label } from '@/lib/text';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/software', 'Software', 'Meltir and Levios AI in focus, Dante live on the App Store, and wesanjs, the platform Levios runs on, in development.');

interface SoftwareContent {
  hero: { title: string };
  manifesto: string;
  productsHead: { title: string };
  releaseLogHead: { label: string };
  releases: [string, string, string, string, string, string][];
  principlesHead: { title: string };
  principles: [string, string][];
}

export default async function SoftwarePage() {
  const c = (await getContent()).pages.software as unknown as SoftwareContent;
  const products = (await getPortfolio()).filter((p) => p.division === 'software').sort((a, b) => Number(b.focus) - Number(a.focus));

  return (
    <>
      <PageHead title={c.hero.title} lede={c.manifesto} />
      <Blades items={products} label="Software" />

      <Section title={c.productsHead.title}>
        <ul className="p-list">{products.map((p) => <ProductRow key={p.slug} item={p} />)}</ul>
      </Section>

      <Section title={label(c.releaseLogHead.label)} band>
        <Table
          label={label(c.releaseLogHead.label)}
          head={['Date', 'Product', 'Release', 'Notes', 'Status']}
          rows={c.releases.map(([when, product, release, notes, status]) => [when, label(product), release, notes, label(status)])}
        />
      </Section>

      <Section title={c.principlesHead.title}>
        <Terms items={c.principles.map(([h, b]) => [label(h), b] as const)} />
      </Section>
    </>
  );
}
