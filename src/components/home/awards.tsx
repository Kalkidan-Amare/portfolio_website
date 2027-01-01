import { Award as AwardIcon } from "lucide-react";
import { awards } from "@/lib/data/awards";
import { Section, SectionHeading } from "@/components/ui/section";
import { Stagger, StaggerItem } from "@/components/animations/stagger";

export function Awards() {
  return (
    <Section id="awards">
      <SectionHeading
        eyebrow="Recognition & Education"
        title="Selections, research, and degrees."
        description="The milestones behind the work — competitive selection, international research, and formal training in software engineering."
      />

      <Stagger className="grid gap-4 md:grid-cols-2">
        {awards.map((award) => (
          <StaggerItem key={award.title}>
            <div className="flex gap-4 rounded-2xl border border-overlay/[0.06] bg-surface/50 p-5 transition-colors hover:border-overlay/[0.12]">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-overlay/[0.08] bg-surface-raised text-primary">
                <AwardIcon className="size-5" />
              </span>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <h3 className="font-semibold">{award.title}</h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {award.year}
                  </span>
                </div>
                <p className="text-sm text-primary">{award.org}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {award.detail}
                </p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
