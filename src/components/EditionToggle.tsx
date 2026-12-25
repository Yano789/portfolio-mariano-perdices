"use client";

import { useEffect, useState } from "react";

type Edition = "morning" | "evening";

/** Morning edition (cream paper) or evening edition (lights down). Remembered per reader. */
export function EditionToggle() {
  const [edition, setEdition] = useState<Edition>("morning");

  useEffect(() => {
    const saved = localStorage.getItem("edition") as Edition | null;
    if (saved === "evening" || saved === "morning") setEdition(saved);
  }, []);

  const flip = () => {
    const next: Edition = edition === "morning" ? "evening" : "morning";
    setEdition(next);
    document.documentElement.dataset.edition = next;
    localStorage.setItem("edition", next);
  };

  return (
    <button type="button" className="edition-toggle" onClick={flip} aria-pressed={edition === "evening"} aria-label="Evening edition (dark pages)" title="Switch edition">
      <span aria-hidden="true">{edition === "morning" ? "☾" : "☀"}</span>
      <span className="edition-label">{edition === "morning" ? "Evening edition" : "Morning edition"}</span>
    </button>
  );
}
