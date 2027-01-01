"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { site } from "@/lib/data/site";
import { onOpenTerminal } from "@/lib/terminal-bus";

interface Line {
  type: "input" | "output";
  text: string;
}

const BANNER: Line[] = [
  { type: "output", text: `${site.name} — interactive shell` },
  { type: "output", text: `Type 'help' for available commands.` },
];

export function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>(BANNER);
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => onOpenTerminal(() => setOpen(true)), []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function print(...out: string[]) {
    setLines((prev) => [...prev, ...out.map((text) => ({ type: "output" as const, text }))]);
  }

  function run(raw: string) {
    const cmd = raw.trim().toLowerCase();
    setLines((prev) => [...prev, { type: "input", text: raw }]);

    switch (cmd) {
      case "":
        break;
      case "help":
        print(
          "Available commands:",
          "  whoami        who is this",
          "  resume        download résumé",
          "  github        open GitHub",
          "  contact       jump to contact",
          "  work          open case studies",
          "  blog          open writing",
          "  stack         core technologies",
          "  kafka         ▸",
          "  docker        ▸",
          "  coffee        ▸",
          "  clear         clear the screen",
          "  exit          close terminal"
        );
        break;
      case "whoami":
        print(
          site.name,
          site.role,
          "Researcher — Explainable & Ethical AI",
          `${site.location}`
        );
        break;
      case "resume": {
        print("Downloading résumé…");
        const a = document.createElement("a");
        a.href = site.resume;
        a.download = "";
        a.click();
        break;
      }
      case "github":
        print("Opening GitHub…");
        window.open(site.github, "_blank");
        break;
      case "linkedin":
        print("Opening LinkedIn…");
        window.open(site.linkedin, "_blank");
        break;
      case "contact":
        print("Jumping to contact…");
        setOpen(false);
        window.location.hash = "#contact";
        break;
      case "work":
      case "projects":
        print("Opening case studies…");
        setOpen(false);
        window.location.assign("/work");
        break;
      case "blog":
      case "writing":
        print("Opening writing…");
        setOpen(false);
        window.location.assign("/blog");
        break;
      case "stack":
        print(
          "Languages    TypeScript · Java · Python · Go",
          "Backend      Node.js · Express · Spring Boot · FastAPI · Gin",
          "Frontend     React · Next.js",
          "Systems      Kafka · Redis · PostgreSQL",
          "Infra        Docker · Linux · CI/CD"
        );
        break;
      case "kafka":
        print(
          "→ producer  ──▶  [ topic ]  ──▶  consumer",
          "at-least-once · ordered per partition · idempotent consumers",
          "(my favorite way to let services talk)"
        );
        break;
      case "docker":
        print("🐳  Reproducible environments. Build once, run anywhere.");
        break;
      case "coffee":
        print("☕  brewing… segmentation fault (core dumped, need more coffee)");
        break;
      case "architecture":
        print(
          "client → gateway → services → kafka → redis → postgres",
          "                      ↳ observability · ci/cd · docker"
        );
        break;
      case "sudo":
        print("Nice try. You already have root here. 🙂");
        break;
      case "ls":
        print("work/   blog/   research/   about/   contact/   resume.pdf");
        break;
      case "clear":
        setLines([]);
        return;
      case "exit":
      case "quit":
        setOpen(false);
        return;
      default:
        print(`command not found: ${cmd}. Type 'help'.`);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    run(value);
    setValue("");
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-label="Terminal"
          aria-modal="true"
        >
          <motion.div
            initial={{ scale: 0.96, y: 12, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 12, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="dark flex h-[26rem] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-overlay/[0.1] bg-[#0b0d12] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-overlay/[0.06] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-500/70" />
                <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
                <span className="h-3 w-3 rounded-full bg-green-500/70" />
                <span className="ml-3 font-mono text-xs text-muted-foreground">
                  kalkidan@portfolio: ~
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close terminal"
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 font-mono text-[0.8rem] leading-relaxed">
              {lines.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.type === "input" ? "text-foreground" : "whitespace-pre-wrap text-muted-foreground"
                  }
                >
                  {line.type === "input" ? (
                    <span>
                      <span className="text-primary">❯</span> {line.text}
                    </span>
                  ) : (
                    line.text
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-overlay/[0.06] px-4 py-3">
              <span className="font-mono text-sm text-primary">❯</span>
              <input
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                spellCheck={false}
                autoComplete="off"
                aria-label="Terminal input"
                className="flex-1 bg-transparent font-mono text-sm text-foreground outline-none"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
