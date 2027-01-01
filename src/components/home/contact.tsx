import { site } from "@/lib/data/site";
import { socials } from "@/lib/data/socials";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";
import { ContactForm } from "@/components/contact/contact-form";

export function Contact() {
  return (
    <Section id="contact">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal>
          <span className="eyebrow">
            <span className="h-px w-6 bg-primary/60" />
            Contact
          </span>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.05]">
            Let&apos;s build something that scales.
          </h2>
          <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground md:text-lg">
            I work with founders, startups, research groups, and engineering
            teams to turn ideas into production-ready systems. Whether it&apos;s
            an architecture, a backend, or a research collaboration — I&apos;d
            like to hear about it.
          </p>

          <div className="mt-8 space-y-1">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-overlay/[0.03]"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-overlay/[0.08] bg-surface-raised text-muted-foreground transition-colors group-hover:text-primary">
                  <s.icon className="size-[18px]" />
                </span>
                <span className="flex flex-col">
                  <span className="text-xs text-muted-foreground">{s.label}</span>
                  <span className="text-sm font-medium">{s.handle}</span>
                </span>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-overlay/[0.08] bg-surface/50 p-6 md:p-8">
            <ContactForm />
            <p className="mt-4 text-xs text-muted-foreground">
              Prefer email? Reach me directly at{" "}
              <a
                href={`mailto:${site.email}`}
                className="text-foreground underline-offset-4 hover:underline"
              >
                {site.email}
              </a>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
