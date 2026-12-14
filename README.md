# Húsnú blog (Next.js)

- `public/blog.html` is the blog (home page, admin, likes, comments, Research hub).
- `app/post/[id]` gives every post its own link with a share preview (title, photo, summary).
- `supabase/setup.sql` creates the database. Run it once in Supabase > SQL Editor.

## Vercel settings
Project > Settings > Environment Variables:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY  (anon public key only, never the service_role key)
- NEXT_PUBLIC_SITE_URL  (optional, your own domain)
Then redeploy.

## Supabase settings
Authentication > URL Configuration: add your Vercel address as the Site URL and as a Redirect URL.
Admin login: open your site with #admin on the end (yoursite.vercel.app/#admin).
