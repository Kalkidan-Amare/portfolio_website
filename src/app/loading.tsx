export default function Loading() {
  return (
    <div className="mx-auto max-w-content px-6 pb-24 pt-28 md:pt-36">
      <div className="animate-pulse space-y-6">
        <div className="h-4 w-40 rounded bg-overlay/[0.05]" />
        <div className="h-12 w-2/3 rounded-lg bg-overlay/[0.05]" />
        <div className="h-5 w-1/2 rounded bg-overlay/[0.04]" />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-40 rounded-2xl bg-overlay/[0.04]" />
          ))}
        </div>
      </div>
      <span className="sr-only" role="status">
        Loading…
      </span>
    </div>
  );
}
