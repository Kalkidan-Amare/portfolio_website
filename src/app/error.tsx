"use client";

import { useEffect } from "react";
import { RotateCw } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // In production this is where an error reporter (e.g. Sentry) would capture.
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-primary">500</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
        Something threw an exception.
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        An unexpected error occurred while rendering this page. You can retry —
        if it persists, it&apos;s on me to fix.
      </p>
      {error.digest && (
        <p className="mt-2 font-mono text-xs text-muted-foreground/60">
          ref: {error.digest}
        </p>
      )}
      <Button onClick={reset} size="lg" className="mt-8">
        <RotateCw className="size-4" /> Try again
      </Button>
    </div>
  );
}
