import { FlaskConical, Microscope } from "lucide-react";
import { research, researchAreas } from "@/lib/data/research";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/animations/reveal";
import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { Badge } from "@/components/ui/badge";

export function Research() {
  return (
    <Section id="research">
      <SectionHeading
        eyebrow="Research"
        title="Where engineering meets research."
        description="Applied AI research through UNESCO LSUE — focused on making intelligent systems transparent, fair, and useful in the real world."
      />

      <Reveal className="mb-10 flex flex-wrap gap-2">
        {researchAreas.map((area) => (
          <span
            key={area}
            className="inline-flex items-center gap-2 rounded-full border border-purple/20 bg-purple/[0.06] px-3.5 py-1.5 text-sm text-purple"
          >
            <Microscope className="size-3.5" />
            {area}
          </span>
        ))}
      </Reveal>

      <Stagger className="grid gap-5 md:grid-cols-3">
        {research.map((item) => (
          <StaggerItem key={item.title} className="h-full">
            <article className="flex h-full flex-col rounded-2xl border border-overlay/[0.06] bg-surface/60 p-6 transition-colors hover:border-overlay/[0.12]">
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-overlay/[0.08] bg-surface-raised text-purple">
                  <FlaskConical className="size-5" />
                </span>
                <Badge className="border-purple/20 bg-purple/[0.08] text-purple">
                  {item.status}
                </Badge>
              </div>
              <h3 className="mt-5 text-lg font-semibold leading-snug">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-muted-foreground">
                {item.venue} · {item.year}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {item.abstract}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-overlay/[0.06] pt-4">
                {item.areas.map((a) => (
                  <Badge key={a}>{a}</Badge>
                ))}
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>

      <Reveal delay={0.1}>
        <p className="mt-8 text-sm text-muted-foreground">
          Publications, thesis, and conference talks —{" "}
          <span className="text-foreground">coming as the work matures.</span>
        </p>
      </Reveal>
    </Section>
  );
}
