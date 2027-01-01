import { GitFork, Github as GithubIcon, Star } from "lucide-react";
import { getGithubData } from "@/lib/github";
import { site } from "@/lib/data/site";
import { Section, SectionHeading } from "@/components/ui/section";
import { Stagger, StaggerItem } from "@/components/animations/stagger";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";

const languageColor: Record<string, string> = {
  Go: "#00ADD8",
  Python: "#3572A5",
  Java: "#b07219",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Rust: "#dea584",
  C: "#555555",
  Shell: "#89e051",
};

export async function GithubStrip() {
  const data = await getGithubData();

  return (
    <Section id="github">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          className="mb-0"
          eyebrow="Open Source"
          title="Building in the open."
          description="A live look at what I'm working on. Repositories, languages, and activity pulled from GitHub."
        />
        <Button asChild variant="secondary" size="sm">
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            <GithubIcon className="size-4" /> @{data.username}
          </a>
        </Button>
      </div>

      {!data.fallback && (
        <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-overlay/[0.06] bg-overlay/[0.04]">
          <Stat value={data.publicRepos} label="Public repositories" />
          <Stat value={data.totalStars} label="Total stars" />
          <Stat value={data.followers} label="Followers" />
        </div>
      )}

      <Stagger className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data.repos.map((repo) => (
          <StaggerItem key={repo.name} className="h-full">
            <a
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-2xl border border-overlay/[0.06] bg-surface/50 p-5 transition-colors hover:border-overlay/[0.12]"
            >
              <div className="flex items-center gap-2">
                <GithubIcon className="size-4 text-muted-foreground" />
                <span className="truncate font-mono text-sm font-medium transition-colors group-hover:text-primary">
                  {repo.name}
                </span>
              </div>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {repo.description || "—"}
              </p>
              <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                {repo.language && (
                  <span className="flex items-center gap-1.5">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: languageColor[repo.language] ?? "#8b93a7" }}
                    />
                    {repo.language}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Star className="size-3.5" /> {repo.stars}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork className="size-3.5" /> {repo.forks}
                </span>
              </div>
              {!data.fallback && (
                <p className="mt-2 text-[0.7rem] text-muted-foreground/70">
                  Updated {formatDate(repo.updatedAt)}
                </p>
              )}
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

function Stat({ value, label }: { value: number; label: string }) {
  return (
    <div className="bg-surface/70 p-5 text-center">
      <p className="text-2xl font-semibold text-gradient-accent">
        {value.toLocaleString()}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{label}</p>
    </div>
  );
}
