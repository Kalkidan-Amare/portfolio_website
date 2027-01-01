import Link from "next/link";
import { nav, site } from "@/lib/data/site";
import { socials } from "@/lib/data/socials";
import { Logo } from "./logo";

const builtWith = ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"];

export function Footer() {
  return (
    <footer className="relative border-t border-overlay/[0.06]">
      <div className="mx-auto grid max-w-content gap-12 px-6 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2.5 text-sm font-semibold">
            <Logo />
            {site.name}
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            {site.tagline} Based in {site.location}.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="text-sm text-foreground underline-offset-4 hover:underline"
          >
            {site.email}
          </a>
        </div>

        <nav aria-label="Footer" className="flex flex-col gap-3">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Navigate
          </span>
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col gap-3">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Connect
          </span>
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <s.icon className="size-4" />
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-content flex-col items-center justify-between gap-3 border-t border-overlay/[0.06] px-6 py-6 text-xs text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <p className="flex items-center gap-1.5">
          Built with {builtWith.join(" · ")} · Deployed on Vercel
        </p>
      </div>
    </footer>
  );
}
