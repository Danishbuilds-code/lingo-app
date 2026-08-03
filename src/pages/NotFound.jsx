import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="pt-24 text-center">
      <p className="font-mono text-signal-600 text-sm mb-3">404</p>
      <h1 className="font-display text-3xl italic text-ink-950 mb-4">
        That page doesn't translate to anything.
      </h1>
      <Link to="/" className="text-signal-600 underline underline-offset-4">
        Back to the translator
      </Link>
    </section>
  );
}
