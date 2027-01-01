"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Command } from "cmdk";
import {
  ArrowRight,
  BookOpen,
  Download,
  FileText,
  FlaskConical,
  Github,
  Home,
  Linkedin,
  Mail,
  MonitorCog,
  Search,
  Terminal as TerminalIcon,
  User,
} from "lucide-react";
import { site } from "@/lib/data/site";
import { onOpenCommandPalette } from "@/lib/command-bus";
import { openTerminal } from "@/lib/terminal-bus";

interface Item {
  slug: string;
  name: string;
}

export function CommandPalette({
  projects,
  posts,
}: {
  projects: Item[];
  posts: Item[];
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();

  // Keyboard: ⌘K / Ctrl+K toggles; header button dispatches an event.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    document.addEventListener("keydown", onKey);
    const off = onOpenCommandPalette(() => setOpen(true));
    return () => {
      document.removeEventListener("keydown", onKey);
      off();
    };
  }, []);

  const run = useCallback((action: () => void) => {
    setOpen(false);
    // Let the dialog close before navigating/side-effecting.
    requestAnimationFrame(action);
  }, []);

  return (
    <Command.Dialog
      open={open}
      onOpenChange={setOpen}
      label="Command palette"
      className="fixed left-1/2 top-[20%] z-[80] w-[calc(100vw-2rem)] max-w-xl -translate-x-1/2 overflow-hidden rounded-2xl border border-overlay/[0.1] bg-surface/95 shadow-2xl backdrop-blur-xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
      overlayClassName="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0"
    >
      <div className="flex items-center gap-3 border-b border-overlay/[0.06] px-4">
        <Search className="size-4 shrink-0 text-muted-foreground" />
        <Command.Input
          placeholder="Search or jump to…"
          className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        <kbd className="hidden rounded border border-overlay/[0.1] px-1.5 py-0.5 font-mono text-[0.65rem] text-muted-foreground sm:inline">
          ESC
        </kbd>
      </div>

      <Command.List className="max-h-[60vh] overflow-y-auto p-2">
        <Command.Empty className="py-8 text-center text-sm text-muted-foreground">
          No results found.
        </Command.Empty>

        <Group heading="Navigate">
          <Row icon={Home} label="Home" onSelect={() => run(() => router.push("/"))} />
          <Row icon={BookOpen} label="Work — Case Studies" onSelect={() => run(() => router.push("/work"))} />
          <Row icon={FileText} label="Writing — Blog" onSelect={() => run(() => router.push("/blog"))} />
          <Row icon={User} label="Experience" onSelect={() => run(() => router.push("/#experience"))} />
          <Row icon={FlaskConical} label="Research" onSelect={() => run(() => router.push("/#research"))} />
          <Row icon={Mail} label="Contact" onSelect={() => run(() => router.push("/#contact"))} />
        </Group>

        <Group heading="Actions">
          <Row
            icon={Download}
            label="Download résumé"
            onSelect={() =>
              run(() => {
                const a = document.createElement("a");
                a.href = site.resume;
                a.download = "";
                a.click();
              })
            }
          />
          <Row
            icon={Mail}
            label="Copy email address"
            onSelect={() => run(() => navigator.clipboard?.writeText(site.email))}
          />
          <Row icon={Github} label="Open GitHub" onSelect={() => run(() => window.open(site.github, "_blank"))} />
          <Row icon={Linkedin} label="Open LinkedIn" onSelect={() => run(() => window.open(site.linkedin, "_blank"))} />
          <Row
            icon={MonitorCog}
            label={`Switch to ${resolvedTheme === "light" ? "dark" : "light"} theme`}
            onSelect={() => run(() => setTheme(resolvedTheme === "light" ? "dark" : "light"))}
          />
          <Row icon={TerminalIcon} label="Open terminal" onSelect={() => run(() => openTerminal())} />
        </Group>

        <Group heading="Case Studies">
          {projects.map((p) => (
            <Row
              key={p.slug}
              icon={ArrowRight}
              label={p.name}
              onSelect={() => run(() => router.push(`/work/${p.slug}`))}
            />
          ))}
        </Group>

        {posts.length > 0 && (
          <Group heading="Writing">
            {posts.map((p) => (
              <Row
                key={p.slug}
                icon={ArrowRight}
                label={p.name}
                onSelect={() => run(() => router.push(`/blog/${p.slug}`))}
              />
            ))}
          </Group>
        )}
      </Command.List>
    </Command.Dialog>
  );
}

function Group({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <Command.Group
      heading={heading}
      className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-muted-foreground"
    >
      {children}
    </Command.Group>
  );
}

function Row({
  icon: Icon,
  label,
  onSelect,
}: {
  icon: typeof Home;
  label: string;
  onSelect: () => void;
}) {
  return (
    <Command.Item
      value={label}
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 text-sm text-muted-foreground aria-selected:bg-overlay/[0.06] aria-selected:text-foreground"
    >
      <Icon className="size-4 shrink-0" />
      {label}
    </Command.Item>
  );
}
