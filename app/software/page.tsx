import { sentence } from '../_components/detail-hero';
import { Principles, ProductRow } from '../_components/portfolio';
import { getContent } from '@/lib/content';
import { getPortfolio } from '@/lib/portfolio';

export const metadata = {
  title: 'Software',
  description: 'Meltir and Levios AI in focus, with Dante in review and wesanjs, the platform Levios runs on, in development.',
};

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
  const products = (await getPortfolio()).filter((p) => p.division === 'software');

  return (
    <>
      <section className="division-head">
        <div className="container">
          <h1 className="h-display">{c.hero.title}</h1>
          <p className="lead">{c.manifesto}</p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <h2 className="h-1 mb-8">{c.productsHead.title}</h2>
          <ul className="p-list">
            {products.map((p) => <ProductRow key={p.slug} item={p} />)}
          </ul>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="h-2 mb-6">{sentence(c.releaseLogHead.label)}</h2>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Product</th>
                  <th>Release</th>
                  <th>Notes</th>
                  <th className="right">Status</th>
                </tr>
              </thead>
              <tbody>
                {c.releases.map((row, i) => (
                  <tr key={i}>
                    <td className="mono">{row[0]}</td>
                    <td>{row[1]}</td>
                    <td>{row[2]}</td>
                    <td className="muted">{row[3]}</td>
                    <td className="right">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="h-2 mb-6">{c.principlesHead.title}</h2>
          <Principles items={c.principles} />
        </div>
      </section>
    </>
  );
}
