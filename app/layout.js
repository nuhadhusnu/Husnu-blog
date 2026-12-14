import { SITE_URL } from '../lib/site';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Húsnú — Bilingual Personal Blog',
  description: 'Thoughts, stories, information and research in English and Dhivehi.',
  openGraph: { siteName: 'Húsnú', type: 'website', images: ['/logo.png'] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
