"use client";

import { useEffect, useRef } from "react";
import { toast } from "sonner";
import { openTerminal } from "@/lib/terminal-bus";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

/** Word triggers typed anywhere (outside inputs) and the Konami code. */
export function EasterEggs() {
  const buffer = useRef("");
  const konami = useRef<number>(0);

  useEffect(() => {
    function isTypingField(el: EventTarget | null): boolean {
      const node = el as HTMLElement | null;
      if (!node) return false;
      const tag = node.tagName;
      return (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        node.isContentEditable === true
      );
    }

    function onKeyDown(e: KeyboardEvent) {
      // Konami sequence
      const expected = KONAMI[konami.current];
      if (e.key === expected || e.key.toLowerCase() === expected) {
        konami.current += 1;
        if (konami.current === KONAMI.length) {
          konami.current = 0;
          document.documentElement.classList.add("dev-mode");
          toast.success("Developer mode unlocked", {
            description: "You found it. Type 'help' in the terminal for more.",
          });
          openTerminal();
        }
      } else {
        konami.current = e.key === KONAMI[0] ? 1 : 0;
      }

      // Word triggers — only when not typing in a field
      if (isTypingField(e.target)) return;
      if (e.key.length !== 1 || !/[a-z]/i.test(e.key)) return;

      buffer.current = (buffer.current + e.key.toLowerCase()).slice(-16);
      const b = buffer.current;

      if (b.endsWith("terminal") || b.endsWith("backend")) {
        buffer.current = "";
        openTerminal();
      } else if (b.endsWith("kafka")) {
        buffer.current = "";
        toast("⚡ Events flowing", {
          description: "at-least-once · ordered per partition · idempotent",
        });
      } else if (b.endsWith("docker")) {
        buffer.current = "";
        toast("🐳 Containerized", { description: "Build once, run anywhere." });
      } else if (b.endsWith("coffee")) {
        buffer.current = "";
        toast("☕ Refueling", { description: "The real dependency of every build." });
      } else if (b.endsWith("redis")) {
        buffer.current = "";
        toast("⚡ Cache warm", { description: "Sub-millisecond, and correct." });
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return null;
}
