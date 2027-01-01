import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";

const lifecycle = [
  "Requirements",
  "Architecture",
  "Backend",
  "Frontend",
  "CI/CD",
  "Deployment",
  "Monitoring",
  "Optimization",
  "Production",
];

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="About"
        title="I design the system before I write the code."
        description="How I think about building software — and why the interesting problems are almost always underneath the surface."
      />

      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
          <p>
            I enjoy the hard part of engineering: taking an ambiguous problem,
            understanding how everything works underneath, and designing a
            system that holds up under real load. I&apos;d rather spend an extra
            day on the architecture than a month unwinding a shortcut.
          </p>
          <p>
            I&apos;m a full-stack engineer and most of my work lives in the
            backend: services, data models, event-driven workflows, and the
            caches and queues that keep them fast. I also build the React
            interfaces on top, because a good API is easier to design when you
            have to use it yourself.
          </p>
          <p>
            The other thread is AI and research. I wrote a paper on explainable
            and ethical credit scoring for financial inclusion, and
            at work I use AI agents to help modernize legacy software. In both,
            the question I care about is the same: how do you know you can trust
            the result?
          </p>
          <p>
            What ties it together is ownership. I like taking a product from a
            rough idea all the way to something running in production, and
            staying responsible for how it behaves once it&apos;s there.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-overlay/[0.06] bg-surface/60 p-6">
            <p className="text-sm font-medium">I work across the whole lifecycle</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Not handed a spec — involved from the first question to the last
              deploy.
            </p>
            <ol className="mt-6 space-y-0">
              {lifecycle.map((step, i) => (
                <li key={step} className="flex items-center gap-4">
                  <div className="flex flex-col items-center">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-overlay/[0.08] bg-surface-raised font-mono text-xs text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {i < lifecycle.length - 1 && (
                      <span className="h-6 w-px bg-gradient-to-b from-primary/40 to-transparent" />
                    )}
                  </div>
                  <span className="pb-6 pt-1.5 text-sm font-medium">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
