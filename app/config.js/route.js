export const dynamic = 'force-dynamic';

// Hands the public Supabase details to the blog page. Set them in Vercel > Settings > Environment Variables.
export function GET() {
  const cfg = {
    SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '',
  };
  return new Response('window.HUSNU_CONFIG = ' + JSON.stringify(cfg) + ';', {
    headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
