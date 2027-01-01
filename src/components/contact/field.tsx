"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface FieldProps {
  label: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}

/** Floating-label wrapper. The control uses `peer` + `placeholder-transparent`. */
export function Field({ label, error, htmlFor, children }: FieldProps) {
  return (
    <div className="relative">
      {children}
      <label
        htmlFor={htmlFor}
        className={cn(
          "pointer-events-none absolute left-4 top-3.5 origin-left text-sm text-muted-foreground transition-all duration-200",
          "peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm",
          "peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-primary",
          "peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs"
        )}
      >
        {label}
      </label>
      {error && (
        <p className="mt-1.5 text-xs text-danger" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

const controlClasses =
  "peer w-full rounded-xl border border-overlay/[0.08] bg-surface/60 px-4 pt-5 pb-2 text-sm text-foreground outline-none transition-colors placeholder:text-transparent focus:border-primary/50 focus:bg-surface-raised/60 focus-visible:ring-2 focus-visible:ring-primary/30";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn(controlClasses, className)} placeholder=" " {...props} />
));
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(controlClasses, "min-h-32 resize-y", className)}
    placeholder=" "
    {...props}
  />
));
Textarea.displayName = "Textarea";
