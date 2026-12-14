import { notFound } from 'next/navigation';
import { getPost, SITE_URL, SITE_NAME, OG_IMAGE, shortText } from '../../../lib/site';
import Redirect from './Redirect';

function pictures(post) {
  const list = Array.isArray(post.images) ? post.images : [];
  return [post.cover_url, ...list].filter((u) => typeof u === 'string' && u.startsWith('https://'));
}
function headline(post) {
  return post.title || shortText(post.body, 60);
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return { title: SITE_NAME };
  const title = headline(post);
  // Short teaser for link previews, ending with "Read more" in the post's language.
  const readMore = post.lang === 'dv' ? 'އިތުރަށް ކިޔާލައްވާ' : 'Read more';
  const teaser = shortText(post.excerpt || post.body, 90);
  const description = teaser.endsWith('…') ? teaser + ' ' + readMore : teaser + (/[.!?؟]$/.test(teaser) ? ' ' : '. ') + readMore;
  const url = SITE_URL + '/post/' + post.id;
  const pics = pictures(post);
  // The post's own photo when it has one, otherwise the site share image.
  const images = pics.length ? [{ url: pics[0], alt: title }] : [OG_IMAGE];
  return {
    title: title + ' | ' + SITE_NAME,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: post.lang === 'dv' ? 'dv_MV' : 'en_US',
      publishedTime: post.created_at,
      authors: [SITE_NAME],
      section: post.category,
      tags: Array.isArray(post.tags) ? post.tags : [],
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images: images.map((i) => i.url) },
  };
}

export default async function PostPage({ params }) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) notFound();
  const rtl = post.lang === 'dv';
  const paragraphs = (post.body || '').split('\n\n');
  const pics = pictures(post);
  return (
    <main dir={rtl ? 'rtl' : 'ltr'} lang={rtl ? 'dv' : 'en'} style={{ maxWidth: 720, margin: '0 auto', padding: 24, fontFamily: 'system-ui, sans-serif', lineHeight: 1.9 }}>
      <Redirect id={post.id} />
      <p style={{ color: '#1d4ed8', fontWeight: 600 }}>{post.category}</p>
      {post.title ? <h1>{post.title}</h1> : null}
      {pics.map((src) => (
        <img key={src} src={src} alt="" style={{ width: '100%', borderRadius: 12, margin: '8px 0' }} />
      ))}
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      <p>
        <a href={'/#post-' + post.id}>Open in the Húsnú blog</a>
      </p>
    </main>
  );
}
