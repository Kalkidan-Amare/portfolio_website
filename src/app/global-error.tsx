"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#080a10",
          color: "#e6e9ef",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
          padding: "1.5rem",
        }}
      >
        <h1 style={{ fontSize: "1.75rem", fontWeight: 600 }}>
          A critical error occurred.
        </h1>
        <p style={{ color: "#8b93a7", marginTop: "0.75rem", maxWidth: 420 }}>
          The application failed to render. Please reload the page.
        </p>
        <button
          onClick={reset}
          style={{
            marginTop: "1.5rem",
            padding: "0.65rem 1.25rem",
            borderRadius: 999,
            border: "none",
            background: "#3b82f6",
            color: "#fff",
            fontSize: "0.9rem",
            cursor: "pointer",
          }}
        >
          Reload
        </button>
        {error.digest && (
          <p style={{ color: "#4b5563", marginTop: "1rem", fontSize: "0.75rem" }}>
            ref: {error.digest}
          </p>
        )}
      </body>
    </html>
  );
}
