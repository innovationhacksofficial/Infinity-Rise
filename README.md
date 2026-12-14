# Infinity Rise — Corporate Website & Lead Generation Platform

**Rise Without Limits.**

Production-ready corporate website for **Infinity Rise**, engineered with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Framer Motion, GSAP, Three.js, Zod, PostgreSQL, and Supabase.

---

## Architecture & Key Features

- **Brand Identity & Design System**: Preserves the original `Infinity Rise Growth Emblem.png` proportions and metallic navy/royal-blue palette (`#081B45`, `#050E26`, `#2563EB`, `#FFFFFF`, `#F5F8FF`, `#DBEAFE`, `#64748B`).
- **Interactive 3D Hero Visual**: Procedurally lit Three.js metallic infinity emblem, upward growth trajectory arrow, ascending growth bars, and flowing digital particles—lazy-loaded client-side (`ssr: false`) with reduced-motion and WebGL fallback support.
- **Full Multi-Page Architecture**:
  - `/` — Executive landing experience across all core sections
  - `/about` — Company philosophy, Vision & Mission, and configurable verified recognition/testimonials
  - `/services` — Detailed capabilities and deliverables for all 9 service practices
  - `/solutions` — Interactive industry explorer, technology stack matrix, and 6-phase development process
  - `/projects` — Reference Solution Architectures + configurable verified client case studies
  - `/careers` — Engineering culture and configurable open positions / talent network
  - `/insights` & `/insights/[slug]` — Engineering playbooks and digital strategy articles
  - `/contact` — Full-featured enquiry portal + configurable WhatsApp, email, and social channels
  - `/privacy-policy` & `/terms` — Legal documentation synced with company settings
- **Lead Generation & Backend API**:
  - `POST /api/enquiries` with shared Zod schema validation, control-character/XSS sanitization, honeypot trap, human fill-timing validation, same-origin check, payload limit, and sliding-window IP rate limiting.
  - `GET /api/health` for uptime monitoring.
- **Security & SEO**:
  - Global HTTP security headers (`HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`).
  - Dynamic `sitemap.xml`, `robots.txt`, Open Graph image (`opengraph-image.tsx`), and `Organization`/`WebSite` JSON-LD metadata.

---

## Local Development Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and fill in your values:
   ```bash
   cp .env.example .env.local
   ```
   *(On Windows PowerShell: `Copy-Item .env.example .env.local`)*

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

   > **Note on local enquiry storage**: When running in development (`npm run dev`) without `SUPABASE_URL` or `DATABASE_URL` configured, validated enquiries are safely appended to `.local-data/enquiries.ndjson`. Production mode (`NODE_ENV=production`) strictly requires Supabase or PostgreSQL configuration.

---

## Database Setup (PostgreSQL or Supabase)

Run the SQL schema in [`db/schema.sql`](db/schema.sql) inside your Supabase SQL Editor or PostgreSQL database.

### Option A: Supabase (Recommended for Vercel)
Set the following server/environment variables:
- `SUPABASE_URL` — Your Supabase project URL
- `SUPABASE_SERVICE_ROLE_KEY` — Service role key (server-only, never exposed to client bundles)

### Option B: Direct PostgreSQL
Set:
- `DATABASE_URL` — Standard PostgreSQL connection string
- `DATABASE_SSL` — `true` (default) or `false` for local non-TLS Postgres

---

## Configuring Company Settings & Verified Content

Infinity Rise strictly avoids fabricated clients, testimonials, awards, or employee counts. Publish verified records in two centralized files:

1. **Contact, WhatsApp & Social Channels (`src/config/company.ts` / `.env.local`)**:
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_CONTACT_EMAIL` (default `hello@infinityrise.in`)
   - `NEXT_PUBLIC_ENQUIRIES_EMAIL` (default `contact@infinityrise.in`)
   - `NEXT_PUBLIC_SUPPORT_EMAIL` (default `support@infinityrise.in`)
   - `NEXT_PUBLIC_CONTACT_PHONE`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` (digits with country code, e.g. `919876543210`)
   - `NEXT_PUBLIC_SOCIAL_LINKEDIN`, `NEXT_PUBLIC_SOCIAL_GITHUB`, `NEXT_PUBLIC_SOCIAL_X`, `NEXT_PUBLIC_SOCIAL_INSTAGRAM`

2. **Verified Case Studies, Testimonials, Recognition & Roles (`src/config/site-content.ts`)**:
   - `PUBLISHED_PROJECTS`: Add approved client case studies with verified outcomes.
   - `VERIFIED_TESTIMONIALS`: Add approved partner quotes.
   - `VERIFIED_RECOGNITION`: Add verified accreditations or awards.
   - `OPEN_POSITIONS`: Add active job openings.

---

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository into **Vercel** (framework preset: **Next.js**).
3. Add all environment variables from `.env.example` in **Project Settings → Environment Variables**.
4. Ensure `NEXT_PUBLIC_SITE_URL` matches your production domain (e.g. `https://infinityrise.in`).
5. Trigger deployment (`npm run build` / `next build`).
6. Connect your custom domain and verify `/sitemap.xml`, `/robots.txt`, and `/api/health`.
