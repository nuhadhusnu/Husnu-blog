export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '') ||
  (process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : '') ||
  'http://localhost:3000';

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

async function rest(query) {
  if (!URL_ || !KEY) return [];
  const res = await fetch(URL_ + '/rest/v1/posts?' + query, {
    headers: { apikey: KEY, Authorization: 'Bearer ' + KEY },
    next: { revalidate: 60 },
  });
  if (!res.ok) return [];
  return res.json();
}

// Only published posts are readable with the public key (Supabase row-level security).
export async function getPost(id) {
  if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
  const rows = await rest('id=eq.' + id + '&status=eq.published&select=*');
  return rows[0] || null;
}

export async function getPublishedPosts() {
  return rest('status=eq.published&select=id,created_at&order=created_at.desc');
}
