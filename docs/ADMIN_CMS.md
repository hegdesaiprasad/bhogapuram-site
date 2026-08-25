# Admin CMS + homepage ads (Supabase)

## What you get

- `/admin` — sign-in protected admin panel
- `/admin/leads` — newest-first enquiry inbox with type filters, read state and delete
- **Blog posts** with body blocks: paragraph, heading, image upload, video upload, YouTube URL
- **Commercial ads** for homepage slots:
  - `home_after_overview`
  - `home_before_guides`
  - `home_cta`
- Existing in-repo TSX blog posts still work; CMS published posts are merged in
- Contact, property, hotel, advertising and news-tip forms persist to `public.leads`

## Credentials to provide

Create a Supabase project, then set these in `.env.local` and in the matching
Vercel project environments (Production, Preview and Development as needed):

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=   # or NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_EMAILS=you@example.com
```

## One-time Supabase setup

1. Open **SQL Editor** in Supabase
2. Run these migrations in order:
   - `supabase/migrations/20260824170637_cms_posts_ads.sql`
   - `supabase/migrations/20260825112207_leads.sql`
3. **Authentication → Users** → add your admin user (email/password)
4. Set admin role (SQL Editor):

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where email = 'you@example.com';
```

5. Copy API keys from **Project Settings → API** into `.env.local`
6. Restart `npm run dev` and open `/admin/login`

## Notes

- Media uploads go to Storage buckets `post-media` and `ad-media` (created by the migration)
- Homepage ad bands render only when an active ad exists for that slot
- Marking `app_metadata.role = admin` is required for RLS write policies
- Public lead submissions use a validated Server Action, service role, a honeypot and
  a ten-minute email/user-agent rate limit. The browser never receives the service key.
- `public.leads` has RLS enabled and no public insert/select policy. Admin reads,
  read-state updates and deletes happen only after a fresh session + `ADMIN_EMAILS`
  or `app_metadata.role = admin` check.
