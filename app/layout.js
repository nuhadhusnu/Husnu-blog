import { SITE_URL, SITE_NAME, SITE_TITLE, DEFAULT_DESCRIPTION, OG_IMAGE } from '../lib/site';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: DEFAULT_DESCRIPTION,
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: DEFAULT_DESCRIPTION,
    locale: 'en_US',
    alternateLocale: ['dv_MV'],
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', title: SITE_TITLE, description: DEFAULT_DESCRIPTION, images: [OG_IMAGE.url] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
