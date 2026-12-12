"use client";

import { useEffect, useState } from "react";

type Page = { id: string; folio: string; name: string };

const TURN_MS = 850;
let turning = false;

const pagesOf = (paper: HTMLElement) => [...paper.querySelectorAll<HTMLElement>(":scope > .page")];
const currentIndex = (paper: HTMLElement) => Math.round(paper.scrollLeft / Math.max(1, paper.clientWidth));

/** A copy of a page, frozen at its scroll position, to swing on the spine. */
function leafOf(page: HTMLElement) {
  const leaf = document.createElement("div");
  leaf.className = "turn-leaf";
  const inner = page.cloneNode(true) as HTMLElement;
  // Ids must stay unique on the real page; SVGs keep theirs so patterns still resolve.
  inner.querySelectorAll<HTMLElement>("[id]").forEach((el) => {
    if (!el.closest("svg")) el.removeAttribute("id");
  });
  inner.removeAttribute("id");
  inner.setAttribute("aria-hidden", "true");
  inner.classList.add("turn-leaf-inner");
  inner.style.transform = "none";
  // The copy sits outside .paper, so carry over the layout the book gives each page.
  const cs = getComputedStyle(page);
  Object.assign(inner.style, { padding: cs.padding, width: "100%", height: "100%", overflowY: "hidden", margin: "0" });
  leaf.appendChild(inner);
  return { leaf, inner };
}

/**
 * Turn the paper to a page, showing the turn: going forward, the current leaf lifts
 * off its spine and swings away to reveal the next; going back, the earlier leaf
 * swings back down over the current one. Several pages at once turn as one leaf.
 */
function goToPage(paper: HTMLElement, index: number) {
  const pages = pagesOf(paper);
  const from = currentIndex(paper);
  const to = Math.max(0, Math.min(pages.length - 1, index));
  if (to === from || turning) return;

  const jump = () => paper.scrollTo({ left: to * paper.clientWidth, behavior: "instant" as ScrollBehavior });
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || typeof Element.prototype.animate !== "function") {
    jump();
    return;
  }

  turning = true;
  const forward = to > from;
  // Forward: the leaf is the page we are leaving. Back: the leaf is the page we are going to.
  const source = forward ? pages[from] : pages[to];
  const r = paper.getBoundingClientRect();
  const stage = document.createElement("div");
  stage.className = "turn-stage";
  Object.assign(stage.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  const shade = document.createElement("div");
  shade.className = "turn-shade";
  const { leaf, inner } = leafOf(source);
  stage.append(shade, leaf);
  document.body.appendChild(stage);
  inner.scrollTop = source.scrollTop;

  if (forward) jump(); // the next page waits underneath

  const lifted = { transform: "rotateY(-100deg)", "--crease": "1" } as unknown as Keyframe;
  const flat = { transform: "rotateY(0deg)", "--crease": "0" } as unknown as Keyframe;
  const mid = { transform: "rotateY(-48deg)", "--crease": "0.8", offset: 0.45 } as unknown as Keyframe;
  const opts: KeyframeAnimationOptions = { duration: TURN_MS, easing: "cubic-bezier(0.45, 0.05, 0.3, 1)", fill: "forwards" };
  const swing = leaf.animate(forward ? [flat, mid, lifted] : [lifted, mid, flat], opts);
  shade.animate(forward ? [{ opacity: 0.9 }, { opacity: 0 }] : [{ opacity: 0 }, { opacity: 0.9 }], opts);

  const done = () => {
    if (!forward) jump();
    stage.remove();
    turning = false;
  };
  swing.onfinish = done;
  swing.oncancel = done;
}

/**
 * The paper is a row of pages you swipe or click through, on every screen.
 * This is the folio strip along the bottom (where you are, and buttons to turn
 * either way) plus, on wide screens, turn tabs at the page edges. Every turn
 * is drawn as a page flip.
 */
export function FlipFolio() {
  const [pages, setPages] = useState<Page[]>([]);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const paper = document.querySelector<HTMLElement>(".paper");
    if (!paper) return;
    const els = pagesOf(paper);
    setPages(els.map((el) => ({ id: el.id, folio: el.dataset.page ?? "", name: el.dataset.name ?? "" })));

    let last = -1;
    const onScroll = () => {
      const i = Math.min(els.length - 1, Math.max(0, currentIndex(paper)));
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
    paper.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Keep the open page in place when the window changes size.
    const onResize = () => paper.scrollTo({ left: Math.max(0, last) * paper.clientWidth, behavior: "instant" as ScrollBehavior });
    window.addEventListener("resize", onResize);

    // Arrow keys turn pages.
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t.closest("input, textarea, .marquee, .chart-scroll, .crossword")) return;
      if (e.key === "ArrowRight") goToPage(paper, currentIndex(paper) + 1);
      if (e.key === "ArrowLeft") goToPage(paper, currentIndex(paper) - 1);
    };
    window.addEventListener("keydown", key);

    // A sideways swipe turns the page (native sideways scrolling is off so every turn is drawn).
    let sx = 0;
    let sy = 0;
    let st = 0;
    let skip = false;
    const touchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      sx = t.clientX;
      sy = t.clientY;
      st = Date.now();
      skip = !!(e.target as HTMLElement).closest(".marquee, .chart-scroll, .crossword, .timeline-scroll, .chart");
    };
    const touchEnd = (e: TouchEvent) => {
      if (skip) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - sx;
      const dy = t.clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4 && Date.now() - st < 900) {
        goToPage(paper, currentIndex(paper) + (dx < 0 ? 1 : -1));
      }
    };
    paper.addEventListener("touchstart", touchStart, { passive: true });
    paper.addEventListener("touchend", touchEnd, { passive: true });

    // A sideways trackpad swipe turns one page per gesture.
    let acc = 0;
    let quietUntil = 0;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      if ((e.target as HTMLElement).closest(".marquee, .chart-scroll, .timeline-scroll, .chart")) return;
      const now = Date.now();
      if (now < quietUntil) return;
      acc += e.deltaX;
      if (Math.abs(acc) > 70) {
        goToPage(paper, currentIndex(paper) + (acc > 0 ? 1 : -1));
        acc = 0;
        quietUntil = now + TURN_MS + 300;
      }
    };
    paper.addEventListener("wheel", wheel, { passive: true });

    // Links to a section (/#opinion) turn to that page instead of jumping.
    const click = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="/#"], a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.split("#")[1];
      const target = id ? document.getElementById(id) : null;
      const page = target?.closest<HTMLElement>(".paper > .page");
      if (!target || !page) return;
      e.preventDefault();
      page.scrollTo({
        top: target === page ? 0 : page.scrollTop + target.getBoundingClientRect().top - page.getBoundingClientRect().top,
      });
      goToPage(paper, els.indexOf(page));
      history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", click, true);

    // Arriving with a #section in the address opens the paper at that page.
    const hash = location.hash.slice(1);
    const start = hash ? document.getElementById(hash)?.closest<HTMLElement>(".paper > .page") : null;
    if (start) paper.scrollTo({ left: els.indexOf(start) * paper.clientWidth, behavior: "instant" as ScrollBehavior });

    return () => {
      document.removeEventListener("click", click, true);
      paper.removeEventListener("scroll", onScroll);
      paper.removeEventListener("touchstart", touchStart);
      paper.removeEventListener("touchend", touchEnd);
      paper.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", key);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const turn = (dir: number) => {
    const paper = document.querySelector<HTMLElement>(".paper");
    if (paper) goToPage(paper, currentIndex(paper) + dir);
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
