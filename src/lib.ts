import { getCollection } from 'astro:content';

/** Published projects, by `order`. Drafts are included only in `npm run dev`. */
export async function getWork() {
  const all = await getCollection('work', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => a.data.order - b.data.order);
}
