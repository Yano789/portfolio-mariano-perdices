"use client";

import { useEffect, useState } from "react";

/** Types and deletes each phrase in turn. Screen readers get the full list once. */
export function Typed({ prefix, words }: { prefix: string; words: string[] }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(words[0].length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const word = words[i];
    let delay = deleting ? 35 : 70;
    if (!deleting && n === word.length) delay = 1800;
    if (deleting && n === 0) delay = 300;
    const id = setTimeout(() => {
      if (!deleting && n === word.length) setDeleting(true);
      else if (deleting && n === 0) {
        setDeleting(false);
        setI((i + 1) % words.length);
      } else setN(n + (deleting ? -1 : 1));
    }, delay);
    return () => clearTimeout(id);
  }, [i, n, deleting, words]);

  return (
    <p className="typed">
      <span className="sr-only">{prefix} {words.join(", ")}.</span>
      <span aria-hidden="true">
        {prefix} <span className="typed-word">{words[i].slice(0, n)}</span>
        <span className="caret" />
      </span>
    </p>
  );
}
