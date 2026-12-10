"use client";

import { useEffect, useState } from "react";

type Page = { id: string; folio: string; name: string };

/**
 * On phones the paper is a row of pages you swipe through. This is the folio
 * strip along the bottom: where you are, and buttons to turn either way.
 * On desktop it hides; the paper scrolls like a broadsheet laid flat.
 */
export function FlipFolio() {
  const [pages, setPages] = useState<Page[]>([]);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const paper = document.querySelector<HTMLElement>(".paper");
    if (!paper) return;
    const els = [...paper.querySelectorAll<HTMLElement>(":scope > .page")];
    // Earlier pages sit on top, so a page curls away over the next one.
    els.forEach((el, i) => (el.style.zIndex = String(els.length - i)));
    setPages(els.map((el) => ({ id: el.id, folio: el.dataset.page ?? "", name: el.dataset.name ?? "" })));

    // Pages are a full screen wide, so the current one falls straight out of the scroll position.
    // (Not an IntersectionObserver: the page-curl transform drags neighbours into view.)
    const onScroll = () => {
      const w = paper.clientWidth;
      if (!w) return;
      const i = Math.min(els.length - 1, Math.max(0, Math.round(paper.scrollLeft / w)));
      setAt(i);
      if (i === last) return;
      last = i;
      // Light up this page's section in the top bar, and slide it into view there.
      const id = els[i].id;
      let current: HTMLAnchorElement | null = null;
      document.querySelectorAll<HTMLAnchorElement>('nav a[href^="/#"]').forEach((a) => {
        const on = a.getAttribute("href") === `/#${id}` || (id === "back" && a.getAttribute("href") === "/#contact");
        if (on) {
          a.setAttribute("aria-current", "true");
          current = a;
        } else a.removeAttribute("aria-current");
      });
      const nav = document.querySelector<HTMLElement>(".topbar nav");
      const link = current as HTMLAnchorElement | null;
      if (nav && link) nav.scrollTo({ left: link.offsetLeft - nav.clientWidth / 2 + link.clientWidth / 2, behavior: "smooth" });
      else nav?.scrollTo({ left: 0, behavior: "smooth" });
    };
    let last = -1;
    paper.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Arrow keys turn pages when the paper is in book mode.
    const key = (e: KeyboardEvent) => {
      if (getComputedStyle(paper).overflowX === "visible") return;
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, .marquee, .chart-scroll, .crossword")) return;
      const w = paper.clientWidth;
      const i = Math.round(paper.scrollLeft / w);
      if (e.key === "ArrowRight") paper.scrollTo({ left: (i + 1) * w, behavior: "smooth" });
      if (e.key === "ArrowLeft") paper.scrollTo({ left: (i - 1) * w, behavior: "smooth" });
    };
    window.addEventListener("keydown", key);
    return () => {
      paper.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", key);
    };
  }, []);

  const turn = (dir: number) => {
    const paper = document.querySelector<HTMLElement>(".paper");
    if (!paper) return;
    const w = paper.clientWidth;
    const target = Math.round(paper.scrollLeft / w) + dir;
    paper.scrollTo({ left: target * w, behavior: "smooth" });
  };

  if (!pages.length) return null;
  const cur = pages[at];
  return (
    <nav className={`folio-bar${at === 0 ? " at-start" : ""}`} aria-label="Turn pages">
      <button type="button" onClick={() => turn(-1)} disabled={at === 0} aria-label="Previous page">
        ←
      </button>
      <p aria-live="polite">
        <span className="folio-num">{cur.folio}</span> {cur.name}
        <span className="folio-of">
          {at + 1} of {pages.length}
        </span>
      </p>
      <button type="button" onClick={() => turn(1)} disabled={at === pages.length - 1} aria-label="Next page">
        →
      </button>
    </nav>
  );
}
