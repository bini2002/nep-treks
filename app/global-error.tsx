"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          fontFamily: "system-ui, sans-serif",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "2rem",
          backgroundColor: "#FAFAF8",
          color: "#1A1A1A",
        }}
      >
        <h1 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.75rem" }}>
          Nepal Treks Himalayan is temporarily unavailable
        </h1>
        <p style={{ color: "#6B6B63", marginBottom: "1.5rem", maxWidth: 420 }}>
          A critical error occurred while loading the site. Please try again.
        </p>
        <button
          onClick={reset}
          style={{
            backgroundColor: "#1c4f53",
            color: "white",
            border: "none",
            borderRadius: "0.75rem",
            padding: "0.75rem 1.5rem",
            fontWeight: 500,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
