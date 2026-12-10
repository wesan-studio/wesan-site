import { notFound } from 'next/navigation';
import { ProductDetail } from '../../_components/product-detail';
import { getProduct, productDivision, staticContent } from '@/lib/content';
import { pageMeta } from '@/lib/meta';

export function generateStaticParams() {
  return staticContent.collections.products.filter((p) => productDivision(p) === 'software').map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return { title: 'Product not found' };
  return pageMeta(`/software/${p.slug}`, `${p.name} · ${p.title.replace(/\n/g, ' ').replace(/\.$/, '')}`, p.lede ?? p.body.find((b) => b.kind === 'p')?.text?.replace(/<[^>]+>/g, ''), true);
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p || productDivision(p) !== 'software') notFound();
  return <ProductDetail p={p} back={{ href: '/software', label: 'Software' }} />;
}
