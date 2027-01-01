# Production Deployment Checklist

A step-by-step for shipping this portfolio to production on Vercel and keeping it
healthy. Work top to bottom; nothing here needs a database or a custom server.

## 0. Pre-flight (must be green)

```bash
npm run lint        # ESLint — no warnings or errors
npm run typecheck   # tsc --noEmit — strict, no errors
npm run build       # production build — all routes generate
```

All three must pass before deploying. CI should run them on every push.

## 1. Environment variables

Set these in **Vercel → Project → Settings → Environment Variables** (Production +
Preview). Never commit real values; `.env.example` documents the names.

| Variable | Required | Notes |
|----------|----------|-------|
| `RESEND_API_KEY` | ✅ | From resend.com/api-keys. Server-only. |
| `CONTACT_TO_EMAIL` | ✅ | `kalkidanamareb@gmail.com` — receives submissions. |
| `CONTACT_FROM_EMAIL` | ✅ | Verified Resend sender, e.g. `Portfolio <noreply@yourdomain.com>`. |
| `NEXT_PUBLIC_SITE_URL` | optional | Canonical URL, e.g. `https://kalkidan-amare.vercel.app`. Drives SEO/OG/sitemap/RSS. When unset, Vercel's production domain is used. |
| `GITHUB_TOKEN` | optional | Lifts the GitHub API rate limit for the live repo strip. A read-only classic/fine-grained token with **no scopes** is enough for public data. Without it, unauthenticated calls (60/hr) are used and the section falls back gracefully. |

## 2. Resend configuration

1. Create a Resend account and add your sending domain (or use `onboarding@resend.dev` for testing).
2. Add the DNS records Resend provides (SPF, DKIM) and wait for verification.
3. Set `CONTACT_FROM_EMAIL` to an address on the verified domain.
4. Test: submit the contact form on a preview deploy and confirm the email arrives.

The contact route already enforces: Zod validation (server-side), an in-memory
rate limit (5/hour/IP), a honeypot field, and a submit-time trap. No extra config needed.

## 3. Vercel deployment settings

- **Framework preset:** Next.js (auto-detected).
- **Build command:** `next build` (default). **Install:** `npm install`. **Output:** `.next` (default).
- **Node version:** 20.x (matches local).
- **Regions:** default is fine; the only dynamic route is the contact API.
- Deploy = `git push`. Production tracks `main`; every PR gets a preview URL.

## 4. Domain setup

1. **Vercel → Settings → Domains** → add your domain (e.g. `kalkidan-amare.vercel.app`, free).
2. Point DNS at Vercel (A/ALIAS or the provided CNAME).
3. Set the apex + `www` and choose a primary; Vercel issues TLS automatically.
4. If `NEXT_PUBLIC_SITE_URL` is set, update it to the final domain and redeploy so canonical
   URLs, OG tags, sitemap, and RSS all reference it.

## 5. Analytics

Lightweight, privacy-friendly options (pick one):

- **Vercel Analytics** — `npm i @vercel/analytics`, render `<Analytics />` in the root layout. Zero-config on Vercel.
- **Vercel Speed Insights** — `npm i @vercel/speed-insights`, render `<SpeedInsights />`. Real-user Core Web Vitals.
- **Plausible** — add the script via `next/script` with `strategy="afterInteractive"`; no cookies, GDPR-friendly.

## 6. Monitoring & error reporting

- **Error reporting (Sentry):** `npx @sentry/wizard@latest -i nextjs`. The
  `app/error.tsx` and `app/global-error.tsx` boundaries already exist — Sentry
  hooks into them. Add `SENTRY_DSN` as an env var.
- **Uptime:** a simple external monitor (e.g. Better Uptime / Vercel's own) hitting `/`.
- **Performance monitoring:** Vercel Speed Insights (above) covers field CWV.

## 7. Caching & headers

Already configured in `next.config.ts`:

- Security headers on all routes: `X-Content-Type-Options`, `X-Frame-Options`,
  `Referrer-Policy`, `Permissions-Policy`, HSTS.
- `poweredByHeader: false`.
- RSS route sets `Cache-Control: public, max-age=3600, s-maxage=3600`.
- Static pages and SSG routes are cached at the edge by Vercel automatically.
- GitHub data revalidates daily (`revalidate: 86400`).

**Optional CSP:** for a strict Content-Security-Policy, add a header/middleware
with a nonce. It's left off by default because Framer Motion / next-themes inject
inline styles; add it deliberately and test motion + theme toggle afterward.

## 8. Image & asset optimization

- `next/image` handles raster optimization (AVIF/WebP) automatically on Vercel.
- Diagrams are inline SVG; icons are tree-shaken from `lucide-react`.
- Fonts are self-hosted via `geist` (no render-blocking Google Fonts request).
- Syntax highlighting (Shiki) runs at build time — zero client-side highlighting JS.

## 9. Post-deploy verification

- [ ] `/` loads; hero, sections, and GitHub strip render.
- [ ] `/work` and each `/work/[slug]` case study render with code + diagrams.
- [ ] `/blog`, each post, TOC scroll-spy, and syntax highlighting work.
- [ ] `⌘K` / `Ctrl+K` opens the command palette and navigation works.
- [ ] Terminal easter egg opens (type `terminal`) and `whoami` / `help` respond.
- [ ] Contact form: success toast on valid submit; email received; invalid rejected.
- [ ] `/robots.txt`, `/sitemap.xml`, `/rss.xml`, `/opengraph-image` all 200.
- [ ] Structured data validates (Google Rich Results Test) for Person, Breadcrumb, BlogPosting.
- [ ] Lighthouse (mobile + desktop): Performance, Accessibility, Best Practices, SEO.
- [ ] Real `public/resume.pdf` is in place (replace the placeholder).

## 10. Content to finalize before launch

- Replace `public/resume.pdf` with the real résumé.
- Confirm real values in `src/lib/data/site.ts`: phone, GitHub/LinkedIn handles.
- Verify project GitHub links and the achievement metrics.
