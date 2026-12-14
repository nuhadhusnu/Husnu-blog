import { notFound } from 'next/navigation';
import { getPost, SITE_URL } from '../../../lib/site';
import Redirect from './Redirect';

function pictures(post) {
  const list = Array.isArray(post.images) ? post.images : [];
  return [post.cover_url, ...list].filter((u) => typeof u === 'string' && u.startsWith('https://'));
}
function headline(post) {
  return post.title || (post.body || '').slice(0, 60);
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const post = await getPost(id);
  if (!post) return { title: 'Húsnú' };
  const pics = pictures(post);
  const description = post.excerpt || (post.body || '').slice(0, 160);
  const image = pics.length ? pics[0] : '/logo.png';
  return {
    title: headline(post) + ' | Húsnú',
    description,
    openGraph: {
      title: headline(post),
      description,
      type: 'article',
      url: SITE_URL + '/post/' + post.id,
      siteName: 'Húsnú',
      images: [image],
    },
    twitter: { card: pics.length ? 'summary_large_image' : 'summary', title: headline(post), description, images: [image] },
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
    <main dir={rtl ? 'rtl' : 'ltr'} style={{ maxWidth: 720, margin: '0 auto', padding: 24, fontFamily: 'system-ui, sans-serif', lineHeight: 1.9 }}>
      <Redirect id={post.id} />
      <p style={{ color: '#19705b', fontWeight: 600 }}>{post.category}</p>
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
