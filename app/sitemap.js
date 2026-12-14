import { SITE_URL, getPublishedPosts } from '../lib/site';

export default async function sitemap() {
  const posts = await getPublishedPosts();
  return [
    { url: SITE_URL + '/', lastModified: new Date() },
    ...posts.map((p) => ({ url: SITE_URL + '/post/' + p.id, lastModified: new Date(p.created_at) })),
  ];
}
