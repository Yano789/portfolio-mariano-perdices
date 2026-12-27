"use client";

import { useState } from "react";

/** "Clip this page": copies a link that opens the paper at this section, for sending to a colleague. */
export function ClipLink({ page, name }: { page: string; name: string }) {
  const [done, setDone] = useState(false);
  const clip = async () => {
    const url = `${window.location.origin}/#${page}`;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Copy this link", url);
      return;
    }
    setDone(true);
    window.setTimeout(() => setDone(false), 2000);
  };
  return (
    <button type="button" className="clip-link" onClick={clip} aria-label={`Copy a link to the ${name} page`}>
      <span aria-hidden="true">✂</span> {done ? "Link copied" : "Clip"}
      <span className="sr-only" aria-live="polite">{done ? "Link copied" : ""}</span>
    </button>
  );
}
