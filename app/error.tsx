"use client";

import { useEffect } from "react";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main style={{ padding: "2rem", fontFamily: "monospace" }}>
      <h1>Something went wrong</h1>
      <p>An unexpected error occurred. If this happens during a live launch, contact Aphelion directly.</p>
      {error.digest && (
        <p style={{ fontSize: "0.75rem", opacity: 0.5 }}>Error reference: {error.digest}</p>
      )}
      <button onClick={reset} style={{ marginTop: "1rem", cursor: "pointer" }}>
        Try again
      </button>
    </main>
  );
}
