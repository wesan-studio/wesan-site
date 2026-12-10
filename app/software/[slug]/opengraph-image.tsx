import { OG_SIZE, productCard } from '@/lib/og-card';

export const size = OG_SIZE;
export const contentType = 'image/png';
export const alt = 'The product on Wesan';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  return productCard((await params).slug);
}
