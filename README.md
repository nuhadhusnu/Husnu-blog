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
1. Authentication > Users: create your admin user (email + password) and tick "Auto Confirm User".
2. Put that same email in `supabase/setup.sql` (line 6), then run the file in SQL Editor.
3. Authentication > Sign In / Providers: turn OFF "Allow new users to sign up", so nobody else can make an account.

Admin login: open your site with #admin on the end (yoursite.vercel.app/#admin) and sign in with that email and password.
Only emails listed in the `admins` table can open the Author Studio.
