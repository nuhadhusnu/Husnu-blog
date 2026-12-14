export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL : '') ||
  (process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : '') ||
  'http://localhost:3000';

export const SITE_NAME = 'Húsnú';
export const SITE_TITLE = 'Húsnú — Bilingual Personal Blog';
export const DEFAULT_DESCRIPTION = 'Thoughts, stories, information and research in English and Dhivehi.';
export const DEFAULT_DESCRIPTION_DV = 'މިއީ އިނގިރޭސި އަދި ދިވެހި ބަހުން ޚިޔާލުތަކާއި، ވާހަކަތަކާއި، މަޢުލޫމާތާއި ދިރާސާތައް ޙިއްޞާކުރާ އަމިއްލަ ބްލޮގެކެވެ.';
// Share image for link previews (WhatsApp, Viber, Facebook…): 1200x630 and small, so every app shows it.
export const OG_IMAGE = { url: '/og-image.jpg', width: 1200, height: 630, alt: 'Húsnú', type: 'image/jpeg' };

// One line of plain text, cut at a word boundary, for preview descriptions.
export function shortText(text, max) {
  const s = String(text || '').replace(/\s+/g, ' ').trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  return (cut.lastIndexOf(' ') > max * 0.6 ? cut.slice(0, cut.lastIndexOf(' ')) : cut) + '…';
}

const URL_ = process.env.NEXT_PUBLIC_SUPABASE_URL;
const KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

async function rest(query, table = 'posts') {
  if (!URL_ || !KEY) return [];
  try {
    const res = await fetch(URL_ + '/rest/v1/' + table + '?' + query, {
      headers: { apikey: KEY, Authorization: 'Bearer ' + KEY },
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

// The About text edited in Author Studio (empty if not set yet).
export async function getSiteAbout() {
  const rows = await rest('select=key,value&key=in.(about_en,about_dv)', 'site_settings');
  const get = (k) => (rows.find((r) => r.key === k) || {}).value || '';
  return { en: get('about_en'), dv: get('about_dv') };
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
