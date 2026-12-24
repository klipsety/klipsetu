# Klipsetu MVP

This is a working full-stack starter for Klipsetu, not a live deployed website. It includes:
- Public resource library
- Supabase-backed admin sign-in
- Admin-only resource uploads and publish/unpublish/delete controls
- Private asset storage and short-lived signed download URLs for published free resources
- Premium records remain locked until a payment and purchase-verification flow is added

## Before starting
You need your own Supabase account/project and a Vercel account. Never share your Supabase service-role key with anyone or put it in a `NEXT_PUBLIC_` variable.

## Setup
1. Create a Supabase project.
2. Open SQL Editor and run all of `supabase/schema.sql`.
3. In Supabase Authentication, create your own user with email/password.
4. In SQL Editor, run this, replacing your email:
   `insert into public.profiles (id,email,is_admin) select id,email,true from auth.users where email='YOUR_EMAIL' on conflict (id) do update set is_admin=true;`
5. Copy `.env.example` to `.env.local`.
6. Fill in the Project URL, anon/public key, and service_role key from Supabase Project Settings > API.
7. Install Node.js 20+ on your computer. In this folder run:
   `npm install`
   `npm run dev`
8. Open `http://localhost:3000`.
9. Visit `/admin`, sign in, and upload your first licensed resource.

## Deploy
1. Push this folder to a private GitHub repository.
2. Import the repository into Vercel.
3. Add all three environment variables from `.env.local` to Vercel project settings.
4. Deploy. Add your domain later if you buy one.

## Notes / current scope
- This starter does not contain 100 real downloadable assets. Only upload original, public-domain, or properly licensed assets you have permission to redistribute.
- Search/category chips are currently visual starter UI; full interactive filtering can be added next.
- Premium payment checkout, purchase history, subscriptions, user profiles, and paid download entitlements are not enabled yet.
- Admin account creation and admin promotion are manual Supabase setup steps. Never expose the service-role key.
- Deleting a resource row does not automatically delete its stored file; remove orphaned files from Supabase Storage separately.
- Keep backups and monitor storage/bandwidth limits. Free tiers have quotas and can change.
