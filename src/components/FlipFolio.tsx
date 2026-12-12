"use client";

import { useEffect, useState } from "react";

type Page = { id: string; folio: string; name: string };

/** Smoothly scroll the book to a page. Chromium can stop a smooth scroll part-way
 * when mandatory snapping and scroll-snap-stop are on, so snapping is switched off
 * for the programmatic turn and restored once the scroll settles. */
function goToPage(paper: HTMLElement, index: number) {
  const n = paper.querySelectorAll(":scope > .page").length;
  const i = Math.max(0, Math.min(n - 1, index));
  paper.style.scrollSnapType = "none";
  let done = false;
  const restore = () => {
    if (done) return;
    done = true;
    paper.style.scrollSnapType = "";
    paper.removeEventListener("scrollend", restore);
  };
  paper.addEventListener("scrollend", restore);
  window.setTimeout(restore, 1400);
  paper.scrollTo({ left: i * paper.clientWidth, behavior: "smooth" });
}

/**
 * The paper is a row of pages you swipe or click through, on every screen.
 * This is the folio strip along the bottom (where you are, and buttons to turn
 * either way) plus, on wide screens, turn tabs at the page edges.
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
      if (e.key === "ArrowRight") goToPage(paper, i + 1);
      if (e.key === "ArrowLeft") goToPage(paper, i - 1);
    };
    window.addEventListener("keydown", key);

    // Links to a section (/#opinion) turn to that page instead of jumping.
    const click = (e: MouseEvent) => {
      if (getComputedStyle(paper).overflowX === "visible") return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="/#"], a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.split("#")[1];
      const target = id ? document.getElementById(id) : null;
      const page = target?.closest<HTMLElement>(".paper > .page");
      if (!target || !page) return;
      e.preventDefault();
      const pages = [...paper.querySelectorAll<HTMLElement>(":scope > .page")];
      page.scrollTo({
        top: target === page ? 0 : page.scrollTop + target.getBoundingClientRect().top - page.getBoundingClientRect().top,
      });
      goToPage(paper, pages.indexOf(page));
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", click, true);
    return () => {
      document.removeEventListener("click", click, true);
      paper.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", key);
    };
  }, []);

  const turn = (dir: number) => {
    const paper = document.querySelector<HTMLElement>(".paper");
    if (!paper) return;
    const w = paper.clientWidth;
    const target = Math.round(paper.scrollLeft / w) + dir;
    goToPage(paper, target);
  };

  if (!pages.length) return null;
  const cur = pages[at];
  return (
    <>
    <button type="button" className="turn-tab prev" onClick={() => turn(-1)} disabled={at === 0} aria-label="Previous page">
      ←
    </button>
    <button type="button" className="turn-tab next" onClick={() => turn(1)} disabled={at === pages.length - 1} aria-label="Next page">
      →
    </button>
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
    </>
  );
}
