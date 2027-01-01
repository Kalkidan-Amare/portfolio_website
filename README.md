# Kalkidan Amare — Portfolio

Premium personal portfolio for a backend / distributed-systems / AI-research engineer.
Dark-first, minimal, and fast — built to communicate engineering maturity within seconds.

> Design & architecture rationale lives in [`docs/ENGINEERING_PLAN.md`](docs/ENGINEERING_PLAN.md).

## Stack

- **Next.js 15** (App Router, RSC-first) · **React 19** · **TypeScript** (strict)
- **Tailwind CSS** with CSS-variable design tokens
- **Framer Motion** for motion · **Lenis** for smooth scroll
- **Radix UI** primitives (Dialog) · **Geist** self-hosted fonts · **Lucide** icons
- **React Hook Form + Zod** for the contact form
- **Resend** for transactional email
- Deploys to **Vercel** with zero config

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in the values below
npm run dev                  # http://localhost:3000
```

### Scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Local dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` | Prettier |

## Environment variables

Set these in `.env.local` (dev) and in the Vercel dashboard (prod). All are
server-only — never prefix contact secrets with `NEXT_PUBLIC_`.

| Variable | Required | Description |
|----------|----------|-------------|
| `RESEND_API_KEY` | yes | Resend API key for the contact form |
| `CONTACT_TO_EMAIL` | yes | Inbox that receives messages (`kalkidanamareb@gmail.com`) |
| `CONTACT_FROM_EMAIL` | yes | Verified Resend sender, e.g. `Portfolio <onboarding@resend.dev>` |
| `NEXT_PUBLIC_SITE_URL` | optional | Canonical site URL (SEO, OG, sitemap). Defaults to the Vercel production domain |

The contact form degrades gracefully: with no email config it returns a clean
"temporarily unavailable" message instead of erroring.

## Project structure

```
src/
├── app/               # Routes, layout, SEO (sitemap/robots/manifest/OG), API
│   └── api/contact/   # The only backend — Resend + rate limit + spam guards
├── components/
│   ├── animations/    # Reveal, Stagger, CountUp, Magnetic, TiltCard, ambient bg
│   ├── contact/       # Contact form + floating-label fields
│   ├── home/          # Landing sections (hero → contact)
│   ├── layout/        # Header, Footer, ThemeToggle, Logo
│   ├── providers/     # Theme + Lenis
│   ├── seo/           # JSON-LD
│   └── ui/            # Button, Badge, Dialog, Section design-system primitives
├── hooks/             # reduced-motion, mounted
├── lib/
│   ├── data/          # Typed content (site, experience, projects, skills, …)
│   ├── email/         # Contact email template (HTML + text, escaped)
│   ├── validations/   # Zod schema shared by client + server
│   ├── rate-limit.ts  # In-memory limiter (Upstash-swappable)
│   └── seo.ts         # Metadata + JSON-LD builders
└── types/             # Shared domain types
```

## Editing content

All content is data — edit files under `src/lib/data/`, not JSX:
experience, projects, skills, capabilities, principles, research, awards, stats.

## Accessibility & performance

- `prefers-reduced-motion` disables Lenis and neutralizes all motion
- Keyboard-navigable, focus-visible rings, skip-to-content link, semantic landmarks
- RSC-first; client JS only in interactive leaves
- Self-hosted fonts (no render-blocking Google Fonts request)

## Deploy

Push to a Vercel-connected repo. Set the env vars above. That's it — no server,
no database, no Docker.
