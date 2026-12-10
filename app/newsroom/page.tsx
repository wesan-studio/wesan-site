import { getContent, getNewsItems, type NewsroomIndexContent } from '@/lib/content';
import { NewsroomClient } from './newsroom-client';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/newsroom', 'Newsroom', 'Every release Wesan and its divisions have published, newest first.');

export default async function NewsroomPage() {
  const content = await getContent();
  const c = content.pages.newsroomIndex as NewsroomIndexContent;
  const items = await getNewsItems();

  return <NewsroomClient c={c} items={items} />;
}
