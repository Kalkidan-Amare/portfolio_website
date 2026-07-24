# Engineering Blueprint — Kalkidan Amare Portfolio

> **Status:** Design phase (Prompt 1 of 3). No implementation code yet.
> **Positioning:** Backend / distributed-systems / AI-research engineer. Emphasis weighting **70% backend · 20% AI+research · 10% frontend.**
> **Bar:** Should read like the personal site of a future Staff Engineer or technical founder — Apple/Linear/Stripe/Anthropic/Vercel calibre, not a template.

---

## 0. Guiding principles (the tie-breakers)

Every decision below resolves against these, in order:

1. **Static by default, dynamic only where it earns it.** The site is a document with motion, not an app. One dynamic surface: the contact form.
2. **Ship the least JavaScript that delivers the feeling.** The "premium" feel comes from typography, spacing, and restrained motion — not megabytes. Motion is opt-in per component and gated behind reduced-motion.
3. **Content is data, not JSX.** Experience, projects, research, principles, skills live in typed data/MDX so the next two prompts (and future edits) touch content, not layout.
4. **Every animation has a job.** Reveal, guide attention, or communicate systems-thinking. Nothing spins, bounces, or decorates for its own sake.
5. **Accessible is non-negotiable, not a pass at the end.** Semantics and keyboard paths are designed in; motion degrades to static.

---

## 1. Folder structure

```
portfolio/
├── app/
│   ├── layout.tsx                 # Root: fonts, <html lang>, theme, Lenis provider, JSON-LD
│   ├── page.tsx                   # Landing (server component, composes sections)
│   ├── globals.css                # Tailwind layers + design tokens (CSS vars)
│   ├── opengraph-image.tsx        # Dynamic OG image (next/og, edge)
│   ├── icon.tsx / apple-icon.tsx  # Generated favicons
│   ├── sitemap.ts                 # Programmatic sitemap
│   ├── robots.ts                  # Programmatic robots
│   ├── manifest.ts                # PWA-lite manifest
│   ├── not-found.tsx
│   ├── work/
│   │   ├── page.tsx               # Project index (server)
│   │   └── [slug]/
│   │       ├── page.tsx           # Project case study (SSG via generateStaticParams)
│   │       └── opengraph-image.tsx
│   ├── research/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── blog/                      # Phase 2 (MDX) — scaffolded, low priority for Prompt 2/3
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── build-with-me/page.tsx     # "Work with me" services page
│   └── api/
│       └── contact/route.ts       # Edge/Node route handler — the ONLY backend
│
├── components/
│   ├── ui/                        # shadcn primitives (heavily restyled)
│   ├── layout/                    # Header, Footer, Nav, MobileNav, ThemeToggle
│   ├── animations/                # Reveal, Stagger, CountUp, MagneticButton, TiltCard, Spotlight
│   ├── home/                      # Hero, LiveStatus, About, Timeline, Philosophy,
│   │                              #   ArchitectureDiagram, ResearchStrip, FeaturedProjects,
│   │                              #   SkillsMatrix, Achievements, GithubStrip, ContactSection
│   ├── work/                      # ProjectCard, ProjectHeader, ArchitectureView, MetricsGrid
│   ├── research/                  # ResearchCard, PublicationList
│   ├── contact/                   # ContactForm (client), form fields
│   ├── command/                   # CommandPalette (⌘K), Terminal easter-egg
│   └── seo/                       # JsonLd component(s)
│
├── content/
│   ├── projects/*.mdx             # Case studies (frontmatter + body)
│   ├── research/*.mdx
│   └── blog/*.mdx                 # Phase 2
│
├── lib/
│   ├── data/                      # Typed static data: experience.ts, principles.ts,
│   │                              #   skills.ts, achievements.ts, socials.ts, site.ts
│   ├── mdx.ts                     # MDX loading/parsing helpers
│   ├── rate-limit.ts              # In-memory + optional Upstash token bucket
│   ├── validations/contact.ts     # Zod schema (shared client+server)
│   ├── seo.ts                     # metadata builders, JSON-LD builders
│   ├── github.ts                  # Build-time GitHub fetch (pinned repos, contributions)
│   └── utils.ts                   # cn(), formatters
│
├── hooks/
│   ├── use-lenis.ts
│   ├── use-mouse-position.ts
│   ├── use-reduced-motion.ts      # wraps + respects prefers-reduced-motion
│   ├── use-command-palette.ts
│   └── use-in-view.ts
│
├── types/                         # Shared domain types (Project, Research, Experience...)
├── constants/                     # nav items, command registry, animation timings
├── styles/                        # optional extra token files if globals grows
├── public/                        # images, resume.pdf, og assets, fonts (if self-hosted)
│
├── .env.example
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json                  # strict, noUncheckedIndexedAccess
├── eslint / prettier config
└── docs/ENGINEERING_PLAN.md       # this file
```

**Why this shape:** feature-first component folders (`home/`, `work/`) keep sections independently editable; `lib/data` + `content/` enforce the "content is data" rule so Prompts 2–3 edit data, not layout; `animations/` centralizes motion so reduced-motion and timing tokens are enforced in one place, not copy-pasted.

---

## 2. Architecture decisions (with justification)

| # | Decision | Why | Trade-off accepted |
|---|----------|-----|--------------------|
| A1 | **Next.js 15 App Router, RSC-first** | Sections are static content → render on the server, ship zero JS for them. Client components only for motion/interactivity. | Steeper mental model (server/client boundary) — mitigated by clear `"use client"` leaf components. |
| A2 | **No database, no auth, no CMS** | The only dynamic need is one email send. A DB would be dead weight and a Lighthouse/perf liability. | Content edits require a deploy — acceptable, and `git push` is the intended workflow. |
| A3 | **MDX for case studies/research/blog; typed TS for structured lists** | Long-form narrative (problem→architecture→metrics) wants prose+components = MDX. Repeating structured items (skills, timeline, principles) want typed arrays for consistency and type-safety. | Two content systems — bounded and each is the right tool. |
| A4 | **Framer Motion as the only animation lib; Three.js deferred/optional** | Framer covers 95% (reveals, stagger, magnetic, tilt, count-up) at low cost. Three.js is heavy (~500KB+) and only justified if the hero 3D card genuinely beats a CSS/Framer 3D-transform version. | Start with CSS 3D transform for the "rotating dev card"; only reach for Three.js if the design demands true 3D depth. Decision revisited in Prompt 2. |
| A5 | **Lenis for smooth scroll, mounted once at root, reduced-motion aware** | Delivers the "premium scroll" without hijacking accessibility if we disable it under `prefers-reduced-motion` and keep native anchor behavior working. | Smooth-scroll libs can fight keyboard/anchor nav — we explicitly guard for it. |
| A6 | **Route handler (`app/api/contact`) not Server Action for the form** | A route handler gives a clean place for rate-limiting, header/IP inspection, and a typed JSON contract, and is trivial to test with curl. Server Actions are great but obscure the HTTP surface we want to harden. | Slightly more wiring than a Server Action — worth it for the security surface. |
| A7 | **Design tokens as CSS variables, consumed via Tailwind theme** | One source of truth for color/space/radii/motion; enables dark-first with a light mode and keeps class names short. | Small upfront setup. |
| A8 | **Build-time GitHub data, not client fetch** | Fetching pinned repos/contributions at build (ISR revalidate daily) keeps the client JS-free and avoids exposing tokens or rate-limit flakiness. | Contribution graph is up to 24h stale — fine for a portfolio. |

---

## 3. Dependency list

**Runtime**
- `next@15`, `react@19`, `react-dom@19`
- `typescript@5`
- `tailwindcss`, `postcss`, `autoprefixer`, `tailwind-merge`, `clsx`, `tailwindcss-animate`
- `framer-motion` (motion)
- `lenis` (smooth scroll)
- `lucide-react`
- shadcn/ui primitives (Radix under the hood): `@radix-ui/*` pulled in per-component via CLI
- `react-hook-form`, `@hookform/resolvers`, `zod`
- `resend` (email) — **Nodemailer only as fallback if Resend unavailable**
- `next-mdx-remote` (or `@next/mdx` + `@mdx-js/*`) + `gray-matter`, `rehype-*`/`remark-*` (slug, autolink, pretty-code via `rehype-pretty-code`/`shiki`)
- `next-themes` (dark-first with light toggle)
- `cmdk` (command palette; shadcn Command wraps it)
- **Optional / conditional:** `three` + `@react-three/fiber` + `@react-three/drei` (only if A4 lands on true 3D); `@upstash/ratelimit` + `@upstash/redis` (only if we want durable rate-limiting beyond in-memory)

**Dev**
- `eslint`, `eslint-config-next`, `prettier`, `prettier-plugin-tailwindcss`
- `@types/*`
- Optional: `@next/bundle-analyzer`

**Deliberately NOT included:** Redux/Zustand (no global state need), EmailJS (client-side, leaks keys, unprofessional — explicitly rejected per brief), any UI kit beyond shadcn, moment/date libs (use `Intl`).

---

## 4. Component hierarchy

```
RootLayout
├── ThemeProvider (next-themes)
├── LenisProvider (client, reduced-motion aware)
├── CommandPaletteProvider (⌘K + "/" + typing "backend")
├── Header (sticky, blur-on-scroll)
│   └── Nav · ThemeToggle · CommandTrigger
├── {page content}
└── Footer

page.tsx (server) composes:
  Hero                → HeroCopy (server) + HeroBackground (client, animated arch diagram)
                        + DevCard (client, 3D tilt)
  LiveStatus          → LocalTime (client) · GithubContributions (server data) · StatTiles
  About               → server (prose) + Reveal wrappers
  ExperienceTimeline  → server list + client TimelineItem (expand/animate)
  Philosophy          → PrincipleAccordion (shadcn Accordion, restyled)
  ArchitectureDiagram → client (hover-to-explain nodes)
  ResearchStrip       → ResearchCard[]
  FeaturedProjects    → ProjectCard[] (magnetic + tilt) → link to /work/[slug]
  SkillsMatrix        → grouped, staggered reveal
  Achievements        → CountUp counters (in-view triggered)
  GithubStrip         → PinnedRepoCard[] (build-time data)
  ContactSection      → ContactForm (client) + copy
```

**Rule:** each `home/*` section is server-rendered shell + a small `"use client"` leaf for motion. The client leaf receives already-rendered content as `children` so text stays in the server bundle.

---

## 5. Rendering strategy (Server vs Client)

- **Server Components (default, majority):** all page shells, every section's text/structure, project & research index and detail pages (SSG), SEO/JSON-LD, footer/header markup.
- **Client Components (leaves only):** `LenisProvider`, `ThemeToggle`, `CommandPalette`/`Terminal`, `ContactForm`, and animation primitives (`Reveal`, `CountUp`, `TiltCard`, `MagneticButton`, `Spotlight`, `HeroBackground`, `LocalTime`).
- **Static generation:** landing, `/work`, `/work/[slug]` (`generateStaticParams`), `/research/*`, `/build-with-me`, blog (phase 2). Fully static HTML.
- **ISR:** only where GitHub data is embedded → `revalidate = 86400` (daily).
- **Dynamic:** only `api/contact/route.ts`.

**Pattern to enforce:** wrap server content in client animation components via `children`, e.g. `<Reveal><ServerText/></Reveal>`. This keeps prose out of client bundles while still animating it.

---

## 6. Contact form architecture

**Flow**
```
ContactForm (client, RHF + zodResolver)
  → validate on client (instant UX)
  → POST /api/contact  (JSON)
      → parse + re-validate with SAME Zod schema (never trust client)
      → honeypot check (hidden field must be empty)
      → time-to-submit check (reject < ~2s = bot)
      → rate limit by IP (token bucket; in-memory default, Upstash optional)
      → Resend.emails.send({ to: kalkidanamareb@gmail.com, ... })
      → 200 {ok:true} | 400 validation | 429 rate-limited | 500 send-failed
  → toast success / inline error, loading state on button, disable during submit
```

**Email payload:** sender name, email, subject, message, submission time (ISO), user-agent, IP (from `x-forwarded-for` when present). Reply-To set to sender so Kal can reply directly.

**Schema (shared, `lib/validations/contact.ts`):** name (2–80), email (valid), subject (2–120), message (10–4000), `_hp` honeypot (must be empty), `_t` render timestamp. Client and server import the identical schema — single source of truth.

**States:** idle → submitting (spinner, disabled) → success (toast + reset) → error (inline + toast, form preserved).

---

## 7. API architecture

- Single route handler: `app/api/contact/route.ts`, `POST` only (405 for others).
- Runtime: **Node** (Resend SDK friendly) unless we choose Edge — decide in Prompt 2 based on Resend/edge compatibility; rate-limit impl must match runtime.
- Contract: JSON in, JSON out, typed via shared Zod-inferred types.
- No other endpoints. No public data API. Keeps attack surface to exactly one method on one path.
- Secrets: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, optional `UPSTASH_*` — server-only env, never `NEXT_PUBLIC_`.

---

## 8. SEO implementation

- **Metadata API** per route (`generateMetadata` for dynamic project/research pages) — titles, descriptions, canonical URLs.
- **`app/sitemap.ts`** and **`app/robots.ts`** — programmatic, include all SSG routes.
- **Open Graph + Twitter cards** via metadata; **dynamic OG images** via `opengraph-image.tsx` (next/og) per project.
- **Structured data (JSON-LD):** `Person` (Kal) + `WebSite` at root; `CreativeWork`/`Article` on case studies & research; `BreadcrumbList` on detail pages. Rendered by a typed `<JsonLd>` server component.
- **Canonical URLs**, semantic heading hierarchy (one `h1`/page), descriptive alt text, `lang="en"`.
- **RSS** for blog (phase 2) via a route that reads MDX frontmatter.

---

## 9. Performance strategy

- RSC-first → minimal client JS (target < ~90KB gzip initial).
- `next/font` self-hosted, `display: swap`, preloaded; limit to 1–2 families + weights actually used.
- `next/image` for all raster assets; SVG for diagrams; explicit dimensions to kill CLS.
- `dynamic()` for heavy/optional client pieces (command palette, any Three.js, hero background) with `ssr:false` where they're purely decorative.
- Lenis + Framer loaded only in the client leaves that use them.
- Motion respects `prefers-reduced-motion` (also a perf win — skips work).
- `@next/bundle-analyzer` in CI-eyeballing before Prompt 3 sign-off.
- **Targets:** Lighthouse ≥ 95 across all four categories (aim 100), LCP < 1.2s, CLS ~0, TBT low.

---

## 10. Security considerations

- Validate every request server-side with Zod (client validation is UX only).
- Honeypot + time-trap + IP rate-limiting for spam/bot protection.
- Escape/normalize user content before templating into the email (no HTML injection; render as text or sanitized).
- No secrets in client bundle; all keys server-only; `.env.example` documents names without values.
- **Security headers** via `next.config.ts` / middleware: CSP (tightened for inline styles/motion), `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`/frame-ancestors, `Permissions-Policy`, HSTS (Vercel).
- Route handler accepts POST only; rejects oversized/malformed bodies early.

---

## 11. Accessibility plan

- Semantic landmarks (`header/main/nav/section/footer`), one `h1` per page, logical heading order.
- Full keyboard operability: focus-visible rings on all interactive elements, command palette and dialogs are Radix (focus-trapped, ESC to close), skip-to-content link.
- ARIA labels on icon-only controls; form fields labelled + `aria-describedby` for errors; errors announced via live region.
- Color contrast ≥ WCAG AA on both themes — verified against tokens.
- `prefers-reduced-motion`: disables Lenis, replaces reveals/parallax/count-up with instant static states.
- Respect OS theme via `next-themes` default.

---

## 12. Deployment strategy

- **Vercel**, App Router native. No custom server, no Docker, no DB.
- Env vars set in Vercel dashboard; documented in `.env.example`.
- Deploy = `git push` → preview per PR, production on main.
- ISR revalidation (GitHub data) handled by Vercel automatically.
- OG images + sitemap/robots generated at build; images optimized by Vercel's pipeline.

---

## 13. Risks & trade-offs

| Risk | Impact | Mitigation |
|------|--------|-----------|
| Motion/Three.js bloats bundle & hurts Lighthouse | Fails perf bar | CSS-3D-first (A4); Three.js only if justified, code-split + `ssr:false`; measure with analyzer. |
| Lenis breaks keyboard/anchor a11y | Fails accessibility bar | Disable under reduced-motion; keep native focus/anchor behavior; test with keyboard only. |
| Over-animation reads as "template," not premium | Undermines the whole positioning | Motion budget: reveal + stagger + one signature interaction per section; nothing spins/bounces. |
| Contact form abuse/spam | Inbox flooded, cost | Honeypot + time-trap + rate limit + server validation. |
| Content sprawl across TS + MDX confuses edits | Slower iteration in Prompts 2–3 | Clear rule (§0.3): structured lists = TS, narrative = MDX; documented in each folder. |
| Dark-first CSP vs inline motion styles | CSP too strict breaks animations, too loose is weak | Tune CSP with nonce/hashes for the minimal inline needed; validate in preview. |
| Scope creep (blog, terminal, konami, dashboard) vs perf/time | Diluted quality | Phase it: Prompt 2 = core sections + contact; Prompt 3 = case studies + command palette/easter eggs + blog scaffold. |

---

## 14. Phasing across the 3 prompts (recommended)

- **Prompt 1 (this doc):** architecture + blueprint. ✅
- **Prompt 2:** scaffold project (Next 15, Tailwind tokens, shadcn, fonts, layout, theme, Lenis, animation primitives) + build the landing sections (Hero → Contact) with real content data + working contact route (Resend) + SEO/sitemap/robots + a11y baseline.
- **Prompt 3:** `/work` + case-study MDX pipeline + `/research` + `/build-with-me`, command palette + terminal/easter eggs, dynamic OG images, GitHub build-time data, blog scaffold, performance pass to Lighthouse targets.

---

## Decisions confirmed (before Prompt 2)

1. **Hero 3D card → CSS/Framer 3D transform first.** ✅ No Three.js unless the design later proves it needs true depth; revisit in Prompt 2 only if warranted.
2. **Rate limiting → in-memory token bucket.** ✅ No Upstash for launch; `lib/rate-limit.ts` written so an Upstash adapter can drop in later without touching the route handler.
3. **Blog → scaffold in Prompt 3 (empty but fully styled MDX pipeline).** ✅ Populate posts later.

## Still open (need input, not blocking Prompt 2 start)

- **Resume:** need `resume.pdf` placed in `public/` and confirmation of the `Download Resume` source/link. Placeholder used until provided.
- **Content:** real copy/data for experience (A2SV, Eskalate, Defense ERP, Kifiya, LSUE), project case studies, research, and metrics will be filled from provided material; realistic placeholders used where absent so layout is reviewable.
