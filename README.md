# Nepal Treks Himalayan

A full-stack trekking company website built with Next.js 14 (App Router), Supabase, and Tailwind CSS. Public marketing site (destinations, packages, booking, contact) plus a protected admin dashboard for managing content.

**New to this project? Start with [`SETUP_GUIDE.md`](./SETUP_GUIDE.md)** — it walks through Supabase setup, environment variables, and running the project step by step from a completely fresh machine.

## Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router, Server Components, Server Actions) |
| Language | TypeScript |
| Database / Auth / Storage | Supabase (Postgres, Supabase Auth, Supabase Storage) |
| Styling | Tailwind CSS |
| Icons | react-icons (Heroicons, Tabler, Font Awesome sets) |
| Forms | react-hook-form + zod |
| Animation | Framer Motion |
| Toasts | sonner |
| Font | Poppins (`next/font/google`) |

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase credentials — see SETUP_GUIDE.md
npm run dev
```

Visit `http://localhost:3000`. The admin dashboard lives at `/admin/login` (you'll need to create an admin user first — see the setup guide).

## Project structure

```
app/
  (site)/            Public pages — layout adds the navbar + footer
    page.tsx          Landing page
    destinations/      List + [slug] detail
    packages/          List + [slug] detail
    about/, contact/, booking/, privacy-policy/
  admin/
    (auth)/login/      Sign-in page (no sidebar)
    (dashboard)/        Sidebar-wrapped admin pages: dashboard, destinations,
                         packages, bookings, messages, testimonials
components/
  ui/                Reusable primitives: Button, Card, Input, Modal, ...
  shared/            Navbar, Footer, SectionHeading, FadeIn, ...
  sections/          Landing page sections (Hero, Testimonials, ...)
  destinations/, packages/, booking/, contact/, about/
  admin/             DataTable, forms, sidebar, delete confirmation, ...
lib/
  supabase/          Typed Supabase clients (browser, server, middleware)
  queries/           Read-only data fetchers (Server Components call these)
  actions/           "use server" mutations (forms call these directly)
  validations/       zod schemas, shared by client forms and server actions
types/               Shared TypeScript types + hand-written Supabase types
supabase/
  schema.sql         Tables, constraints, indexes, RLS policies, storage bucket
  seed.sql           Demo data: 10 destinations, 10 packages, testimonials, team
```

## Environment variables

See `.env.example`. All three Supabase keys are required — the setup guide explains exactly where to find each one.

## Scripts

```bash
npm run dev       # start the dev server
npm run build     # production build
npm run start     # run a production build locally
npm run lint      # ESLint
```

## Notes on demo content

Seed data uses [Picsum Photos](https://picsum.photos) (seeded, stable placeholder photography) for destination/package images and [Pravatar](https://pravatar.cc) for testimonial/team headshots. Neither is real Himalayan photography — swap both for licensed images before launching to production. Social links in the footer and the phone/email in the footer and Contact page are placeholders too.
