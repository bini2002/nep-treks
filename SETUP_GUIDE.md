# Setup Guide

A complete, step-by-step guide to running this project from a totally fresh machine. Follow the sections in order — later steps depend on earlier ones.

## 1. Prerequisites

Install these before you start:

- **Node.js 18.18 or newer** (Node 20 LTS recommended). Check your version with:
  ```bash
  node --version
  ```
  If you need to install or switch versions, [nvm](https://github.com/nvm-sh/nvm) is the easiest way:
  ```bash
  nvm install 20
  nvm use 20
  ```
- **npm** (ships with Node — this project's scripts and lockfile assume npm, though yarn/pnpm will work too if you regenerate the lockfile).
- **Git**, to clone the repository.
- **A free Supabase account** — sign up at [supabase.com](https://supabase.com). No credit card required for the free tier used here.
- **The Supabase CLI** (optional but recommended for running the SQL migration files from your terminal instead of pasting into the dashboard):
  ```bash
  npm install -g supabase
  ```

## 2. Cloning & installing

```bash
git clone <your-repository-url> nepal-treks-himalayan
cd nepal-treks-himalayan
npm install
```

This installs Next.js, Supabase client libraries, Tailwind, and every other dependency listed in `package.json`.

## 3. Supabase project setup

### 3.1 Create a new project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard) and click **New project**.
2. Choose an organization, give the project a name (e.g. `nepal-treks-himalayan`), set a database password (save it somewhere — you won't need it for this app, but keep it safe), and pick a region close to your users.
3. Wait 1–2 minutes for the project to finish provisioning.

### 3.2 Find your Project URL and API keys

1. In your new project, go to **Project Settings** (gear icon, bottom of the left sidebar) → **API**.
2. You'll need three values from this page:
   - **Project URL** → this is `NEXT_PUBLIC_SUPABASE_URL`
   - **Project API keys → `anon` `public`** → this is `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **Project API keys → `service_role`** → this is `SUPABASE_SERVICE_ROLE_KEY` (click "Reveal" to see it)

Keep this browser tab open — you'll copy these into `.env.local` in step 4.

### 3.3 Run the schema and seed SQL

You have two options — pick whichever you're more comfortable with.

**Option A: Supabase Dashboard SQL Editor (simplest)**

1. In your Supabase project, go to the **SQL Editor** tab.
2. Click **New query**, paste the entire contents of `supabase/schema.sql` from this repo, and click **Run**. This creates all six tables, their constraints, indexes, Row Level Security policies, and a storage bucket.
3. Click **New query** again, paste the entire contents of `supabase/seed.sql`, and click **Run**. This inserts 10 destinations, 10 packages (with full day-by-day itineraries), 10 testimonials, 6 team members, and a handful of sample bookings/messages so the admin dashboard has something to show immediately.

**Option B: Supabase CLI**

```bash
supabase login
supabase link --project-ref <your-project-ref>   # found in Project Settings > General
supabase db execute -f supabase/schema.sql
supabase db execute -f supabase/seed.sql
```

### 3.4 Verify it worked

In the Supabase dashboard, go to **Table Editor**. You should see `destinations`, `packages`, `bookings`, `messages`, `testimonials`, and `team_members`, each with rows in it (10 destinations, 10 packages, etc.).

## 4. Environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in the three values you copied in step 3.2:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

`NEXT_PUBLIC_`-prefixed variables are safe to expose to the browser (Supabase's anon key is designed for this — Row Level Security, set up in `schema.sql`, is what actually protects your data). The service role key is **not** prefixed with `NEXT_PUBLIC_` and must never be exposed client-side; it's only used in a narrowly-scoped server-only helper (`createServiceRoleClient` in `lib/supabase/server.ts`) for the rare case an admin operation needs to bypass Row Level Security.

Restart your dev server after editing `.env.local` — Next.js only reads env files on startup.

## 5. Supabase Storage setup

`schema.sql` already creates a public `destination-images` storage bucket with policies allowing public read access and authenticated (admin) upload/update/delete. There's nothing extra to do here for the app to run — image URLs in the demo data point to Picsum/Pravatar placeholders, not Supabase Storage.

If you want to upload your own photos through Supabase Storage instead of hot-linking placeholder URLs:

1. In the Supabase dashboard, go to **Storage** → you should already see the `destination-images` bucket.
2. Upload images there (drag and drop works), then copy the **public URL** of each file.
3. Paste those URLs into the "Image URLs" field when creating/editing a destination or package in the admin dashboard.

## 6. Creating the first admin user

There's no public sign-up form for `/admin` by design. Create your first (and any additional) admin user directly in Supabase:

1. In the Supabase dashboard, go to **Authentication** → **Users**.
2. Click **Add user** → **Create new user**.
3. Enter an email and password, and make sure **Auto Confirm User** is checked (so you don't need to click an email confirmation link).
4. Click **Create user**.

That's it — any user that exists in Supabase Auth can sign in at `/admin/login`. There's no separate "admin" role/table; if someone can sign in, they're treated as an admin (see the comment at the top of `schema.sql` if you want to add role-based restrictions later).

## 7. Running the project locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You should see the homepage with a hero image, featured destinations, and featured packages pulled live from your Supabase database.

- Public site: `http://localhost:3000`
- Admin login: `http://localhost:3000/admin/login`

If the homepage loads but shows no destinations/packages, double check step 3.3 (seed data) actually ran successfully.

## 8. Building for production

```bash
npm run build
npm run start
```

Before deploying, run through this checklist:

- [ ] `npm run build` completes with no errors
- [ ] `.env.local` is **not** committed to git (it's already in `.gitignore`)
- [ ] You've created at least one admin user (step 6)
- [ ] Real Supabase credentials (not placeholders) are set in your hosting provider's environment variables
- [ ] Placeholder Picsum/Pravatar images have been swapped for real photography (optional, but recommended before a real launch)

## 9. Deployment guide (Vercel)

1. Push this repository to GitHub (or GitLab/Bitbucket).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel will auto-detect Next.js — no build settings need to change.
4. Before deploying, add your three environment variables under **Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
5. Click **Deploy**.
6. Once deployed, visit `https://your-project.vercel.app/admin/login` and sign in with the admin user you created in step 6.

Any other Node-compatible host (Netlify, Railway, Render, a self-managed server) works the same way — install dependencies, set the same three environment variables, run `npm run build`, then `npm run start`.

## 10. Troubleshooting

**"Invalid API key" or blank pages with Supabase errors in the console**
Your `.env.local` values are missing, mistyped, or you forgot to restart `npm run dev` after editing them. Double-check against step 3.2 and 4.

**Homepage loads but no destinations/packages appear**
The seed data (step 3.3) either didn't run or failed partway through. Open the Supabase **Table Editor** and check the `destinations` table has rows. If `seed.sql` errored partway, it's safe to re-run — it truncates its own tables before reinserting.

**"new row violates row-level security policy" when submitting a form**
This usually means `schema.sql` wasn't fully run, or ran before an error interrupted it. Re-run the entire `schema.sql` file — it uses `create table if not exists` guards so it's safe to run again on a project where it partially succeeded (though if a specific policy already exists, Postgres will error on that one `create policy` line — in that case, drop the offending policy first or run only the missing statements).

**Images don't load / Next.js error about "hostname not configured"**
Any image domain you use must be added to `images.remotePatterns` in `next.config.js`. `picsum.photos`, `i.pravatar.cc`, and `*.supabase.co` are already whitelisted; add your own domain there if you host images elsewhere.

**Signing in at `/admin/login` redirects back to the login page**
Either the user doesn't exist yet (see step 6), the password is wrong, or "Auto Confirm User" wasn't checked when the user was created (an unconfirmed user can't sign in). You can manually confirm a user from **Authentication → Users** in the dashboard.

**`npm run build` fails with a TypeScript error after you changed the schema**
If you add/remove/rename a column in `schema.sql`, update the matching type in `types/database.ts` and `types/index.ts` to match — they're hand-written to mirror the database rather than auto-generated. If you have the Supabase CLI linked, you can regenerate `types/database.ts` automatically:
```bash
supabase gen types typescript --project-id <your-project-ref> > types/database.ts
```

**Booking or contact form submits but nothing shows up in the admin dashboard**
Admin list pages fetch fresh on every request (`export const dynamic = "force-dynamic"`), so this is almost never a caching issue — check the Supabase **Table Editor** directly to confirm the row was actually inserted, and check your browser console / terminal for a Supabase error if not.

## 11. Project structure overview

```
app/
├─ layout.tsx              Root layout: fonts, metadata, toast provider
├─ (site)/                 Public-facing route group (URL-transparent)
│  ├─ layout.tsx            Adds Navbar + Footer
│  ├─ page.tsx               Landing page
│  ├─ destinations/          List page + [slug] detail page
│  ├─ packages/              List page + [slug] detail page
│  ├─ about/, contact/       Static-ish content pages
│  ├─ booking/               Package picker + [packageId] booking form
│  └─ privacy-policy/
└─ admin/
   ├─ (auth)/login/          Sign-in page — no sidebar, centered card
   └─ (dashboard)/           Sidebar-wrapped, session-protected
      ├─ page.tsx             Dashboard overview with stat cards
      ├─ destinations/        List, new, [id]/edit
      ├─ packages/            List, new, [id]/edit
      ├─ bookings/            List with inline status change + delete
      ├─ messages/            List with view/mark-read + delete
      └─ testimonials/        List, new, [id]/edit

components/
├─ ui/          Design-system primitives (Button, Card, Input, Modal, ...)
├─ shared/      Cross-page building blocks (Navbar, Footer, FadeIn, ...)
├─ sections/    Landing-page sections
├─ admin/       Admin-only building blocks (DataTable, forms, sidebar, ...)
└─ destinations/, packages/, booking/, contact/, about/

lib/
├─ supabase/    client.ts (browser), server.ts (RSC/Server Actions),
│               middleware.ts (session refresh + /admin route protection)
├─ queries/     Read functions — called directly from Server Components
├─ actions/     "use server" mutations — called directly from client forms
└─ validations/ zod schemas shared by both client-side and server-side validation

types/          Shared TypeScript interfaces + hand-written Supabase types
supabase/       schema.sql (tables/RLS/storage) + seed.sql (demo data)
middleware.ts   Root middleware — delegates to lib/supabase/middleware.ts
```

**How data flows:** Server Components (pages) call functions in `lib/queries/*` directly to fetch data at request time — no client-side data fetching library is used. Forms are Client Components using `react-hook-form` + `zod`; on submit, they call a function from `lib/actions/*` directly (Next.js turns this into an RPC call under the hood). Each action re-validates with the same zod schema server-side, writes to Supabase, calls `revalidatePath()` for any pages that need to reflect the change, and returns a `{ success, error? }` result for the form to show as a toast.
