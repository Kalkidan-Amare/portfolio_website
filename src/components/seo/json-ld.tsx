/** Renders a JSON-LD script tag. Server component. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Structured data is trusted, static content authored in-repo.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
