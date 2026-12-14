import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { SITE_URL, SITE_NAME, SITE_TITLE, DEFAULT_DESCRIPTION, DEFAULT_DESCRIPTION_DV, OG_IMAGE, shortText, getSiteAbout } from '../lib/site';

// The home page is the blog app in public/blog.html. It is served from here so its link preview
// (WhatsApp, Viber, Facebook, X…) gets full tags with absolute addresses, which those apps need.
export const dynamic = 'force-static';
export const revalidate = 300; // pick up a new About text within 5 minutes

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
  let html = await readFile(path.join(process.cwd(), 'public', 'blog.html'), 'utf8');
  const about = await getSiteAbout();
  // English and Dhivehi About text together, e.g. "A bilingual journal… | މިއީ …"
  const description = [shortText(about.en || DEFAULT_DESCRIPTION, 150), shortText(about.dv || DEFAULT_DESCRIPTION_DV, 150)]
    .filter(Boolean)
    .join(' | ');
  const url = SITE_URL + '/';
  const image = SITE_URL + OG_IMAGE.url;

  const head = [
    `<title>${esc(SITE_TITLE)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:title" content="${esc(SITE_TITLE)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:locale:alternate" content="dv_MV" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:secure_url" content="${esc(image)}" />`,
    `<meta property="og:image:type" content="${OG_IMAGE.type}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE.width}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE.height}" />`,
    `<meta property="og:image:alt" content="${esc(OG_IMAGE.alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(SITE_TITLE)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
  ].join('\n  ');

  // Replace the basic tags at the top of blog.html (title … og:description) with the full set.
  const basic = /<title>[\s\S]*?<meta property="og:description"[^>]*>/;
  html = basic.test(html) ? html.replace(basic, head) : html.replace('</head>', '  ' + head + '\n</head>');

  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
