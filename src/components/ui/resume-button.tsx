"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { site } from "@/lib/data/site";
import { Button, type ButtonProps } from "./button";

interface ResumeButtonProps extends Omit<ButtonProps, "asChild"> {
  label?: string;
}

/** Downloads the résumé and confirms with a toast. */
export function ResumeButton({ label = "Download Resume", ...props }: ResumeButtonProps) {
  function download() {
    const a = document.createElement("a");
    a.href = site.resume;
    a.download = "Kalkidan-Amare-Resume.pdf";
    document.body.appendChild(a);
    a.click();
    a.remove();
    toast.success("Résumé downloading", {
      description: "Thanks for taking a look.",
    });
  }

  return (
    <Button onClick={download} {...props}>
      <Download className="size-4" /> {label}
    </Button>
  );
}
