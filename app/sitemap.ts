import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/meta';
import { siteMap } from '@/lib/site-map';

/** sitemap.xml, from the same list the /sitemap page shows. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const groups = await siteMap();
  return groups.flatMap((g) => g.entries).map((e) => ({ url: `${SITE_URL}${e.path === '/' ? '' : e.path}` }));
}
