import { stats } from "@/lib/data/stats";
import { CountUp } from "@/components/animations/count-up";
import { Stagger, StaggerItem } from "@/components/animations/stagger";

/** Animated statistic cards directly below the hero. */
export function SocialProof() {
  return (
    <div className="relative mx-auto w-full max-w-content px-6 pb-8">
      <Stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-overlay/[0.06] bg-overlay/[0.04] md:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <StaggerItem
            key={s.label}
            className="group bg-surface/70 p-5 transition-colors hover:bg-surface-raised/80"
          >
            <div className="text-2xl font-semibold tracking-tight md:text-3xl">
              <CountUp
                to={s.value}
                prefix={s.prefix}
                suffix={s.suffix}
                className="text-gradient-accent"
              />
            </div>
            <p className="mt-1 text-sm font-medium">{s.label}</p>
            {s.sublabel && (
              <p className="mt-0.5 text-xs leading-snug text-muted-foreground">
                {s.sublabel}
              </p>
            )}
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}
