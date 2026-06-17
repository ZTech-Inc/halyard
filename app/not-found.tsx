import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Not Found | Halyard by Aphelion Labs",
};

export default function NotFound() {
  return (
    <main style={{ padding: "2rem", fontFamily: "monospace" }}>
      <h1>404</h1>
      <p>This page does not exist. The launch you are looking for may have moved or been removed.</p>
      <Link href="/">Return to home</Link>
    </main>
  );
}
