import { notFound } from 'next/navigation';
import { ProductDetail } from '../../_components/product-detail';
import { getProduct, productDivision, staticContent } from '@/lib/content';
import { pageMeta } from '@/lib/meta';

export function generateStaticParams() {
  return staticContent.collections.products.filter((p) => productDivision(p) === 'studio').map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return { title: 'Game not found' };
  return pageMeta(`/studio/${p.slug}`, `${p.name} · ${p.title.replace(/\n/g, ' ').replace(/\.$/, '')}`, p.lede, true);
}

export default async function GameDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p || productDivision(p) !== 'studio') notFound();
  return <ProductDetail p={p} back={{ href: '/studio', label: 'Studio' }} />;
}
