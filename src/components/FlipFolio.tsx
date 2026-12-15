"use client";

import { useEffect, useState } from "react";
import { createCurl, type Curl } from "./pageCurl";

type Page = { id: string; folio: string; name: string };

const TURN_MS = 820;
let turning = false;

const pagesOf = (paper: HTMLElement) => [...paper.querySelectorAll<HTMLElement>(":scope > .page")];
const currentIndex = (paper: HTMLElement) => Math.round(paper.scrollLeft / Math.max(1, paper.clientWidth));
const jumpTo = (paper: HTMLElement, i: number) => paper.scrollTo({ left: i * paper.clientWidth, behavior: "instant" as ScrollBehavior });
const ease = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t);

/**
 * One turn in progress. Forward, the leaf is the page being left and the next page
 * waits underneath; back, the leaf is the earlier page, curled away at the start,
 * and settles flat over the current one. `t` runs 0 (flat on the right) to 1 (turned
 * over onto the left), whichever way the reader is going.
 */
type Turn = { curl: Curl; forward: boolean; from: number; to: number; t: number; lift: number };

function beginTurn(paper: HTMLElement, to: number, fromBottom: boolean): Turn | null {
  const pages = pagesOf(paper);
  const from = currentIndex(paper);
  to = Math.max(0, Math.min(pages.length - 1, to));
  if (to === from) return null;
  const forward = to > from;
  const curl = createCurl(paper, forward ? pages[from] : pages[to], fromBottom);
  if (forward) jumpTo(paper, to);
  const turn = { curl, forward, from, to, t: forward ? 0 : 1, lift: 0 };
  drawTurn(turn);
  return turn;
}

/** Where the lifted corner is for a given progress: it travels across and back to the spine side, arcing up a little. */
function drawTurn(turn: Turn) {
  const { curl, t } = turn;
  const W = curl.width;
  const H = curl.height;
  const up = curl.corner.y === 0 ? 1 : -1;
  const x = W - 2 * W * t;
  const y = curl.corner.y + up * (Math.sin(Math.PI * t) * H * 0.12 + turn.lift);
  curl.draw({ x, y });
}

/** Finish a turn (or let it fall back) with the remaining motion animated. */
function settle(paper: HTMLElement, turn: Turn, complete: boolean, ms = TURN_MS) {
  const target = turn.forward === complete ? 1 : 0;
  const start = turn.t;
  const lift0 = turn.lift;
  const duration = Math.max(160, Math.abs(target - start) * ms);
  const t0 = performance.now();
  const step = (now: number) => {
    const k = Math.min(1, (now - t0) / duration);
    turn.t = start + (target - start) * ease(k);
    turn.lift = lift0 * (1 - k);
    drawTurn(turn);
    if (k < 1) return nextFrame(step);
    turn.curl.remove();
    // Landed on the earlier page going back, or fell back to the page we started on going forward.
    if (!turn.forward && complete) jumpTo(paper, turn.to);
    if (turn.forward && !complete) jumpTo(paper, turn.from);
    turning = false;
  };
  nextFrame(step);
}

/** The next animation frame, or a timer if the browser is holding frames back (a hidden or background pane), so a turn always finishes. */
function nextFrame(cb: (now: number) => void) {
  let done = false;
  const run = () => {
    if (done) return;
    done = true;
    cb(performance.now());
  };
  requestAnimationFrame(run);
  setTimeout(run, 50);
}

/** Turn to a page with the full curl, as the buttons, keys and links do. */
function goToPage(paper: HTMLElement, index: number) {
  if (turning) return;
  const to = Math.max(0, Math.min(pagesOf(paper).length - 1, index));
  if (to === currentIndex(paper)) return;
  turning = true;
  const turn = beginTurn(paper, to, true);
  if (!turn) {
    turning = false;
    return;
  }
  settle(paper, turn, true);
}

/** Counts a page's headline figures up from zero, keeping their commas and suffixes. */
function countUp(page: HTMLElement) {
  page.querySelectorAll<HTMLElement>(".fig-num").forEach((el) => {
    const text = el.dataset.final ?? el.textContent ?? "";
    el.dataset.final = text;
    const m = text.match(/^([\d,]+)(.*)$/);
    if (!m) return;
    const target = Number(m[1].replace(/,/g, ""));
    if (target < 3) return;
    const start = performance.now();
    const ms = 1100;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const v = Math.round(target * (1 - Math.pow(1 - t, 3)));
      el.textContent = v.toLocaleString("en-US") + m[2];
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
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
      // Diagrams on the open page play in; leaving a page resets them for next time.
      els.forEach((el, k) => {
        if (k !== i) el.classList.remove("live");
      });
      window.setTimeout(() => {
        if (last !== i) return;
        els[i].classList.add("live");
        countUp(els[i]);
      }, 120);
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
    document.documentElement.classList.add("anim");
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

    // Drag the page: it curls after your finger (or mouse) and finishes or falls back when you let go.
    let down: { x: number; y: number; t: number; id: number } | null = null;
    let drag: Turn | null = null;
    let lastX = 0;
    let lastT = 0;
    let vx = 0;
    const blocked = (el: EventTarget | null) =>
      !!(el as HTMLElement | null)?.closest?.(".marquee, .chart-scroll, .crossword, .timeline-scroll, .chart, input, textarea, button, select");
    const pointerDown = (e: PointerEvent) => {
      if (turning || (e.pointerType === "mouse" && e.button !== 0) || blocked(e.target)) return;
      down = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId };
      lastX = e.clientX;
      lastT = down.t;
      vx = 0;
    };
    const pointerMove = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return;
      const dx = e.clientX - down.x;
      const dy = e.clientY - down.y;
      const now = performance.now();
      vx = (e.clientX - lastX) / Math.max(1, now - lastT);
      lastX = e.clientX;
      lastT = now;
      if (!drag) {
        if (Math.abs(dx) < 12 || Math.abs(dx) < Math.abs(dy) * 1.2) {
          if (Math.abs(dy) > 14) down = null; // a vertical scroll, not a turn
          return;
        }
        const i = currentIndex(paper);
        const to = i + (dx < 0 ? 1 : -1);
        if (to < 0 || to >= els.length) {
          down = null;
          return;
        }
        turning = true;
        const r = paper.getBoundingClientRect();
        drag = beginTurn(paper, to, down.y - r.top > r.height / 2);
        if (!drag) {
          turning = false;
          down = null;
          return;
        }
        document.documentElement.classList.add("curling");
        try {
          paper.setPointerCapture(e.pointerId);
        } catch {}
      }
      // A finger's width of travel turns about half a page.
      const W = drag.curl.width;
      const travel = drag.forward ? -dx : dx;
      const k = Math.max(0, Math.min(1, travel / (W * 0.9)));
      drag.t = drag.forward ? k : 1 - k;
      const r = paper.getBoundingClientRect();
      const fy = e.clientY - r.top;
      drag.lift = Math.max(-drag.curl.height * 0.3, Math.min(drag.curl.height * 0.3, drag.curl.corner.y === 0 ? fy - down.y + r.top : down.y - r.top - fy));
      drawTurn(drag);
    };
    const pointerUp = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return;
      down = null;
      document.documentElement.classList.remove("curling");
      if (!drag) return;
      const turn = drag;
      drag = null;
      const progress = turn.forward ? turn.t : 1 - turn.t;
      const flick = (turn.forward ? -vx : vx) > 0.5;
      settle(paper, turn, progress > 0.33 || flick, TURN_MS * 0.8);
    };
    paper.addEventListener("pointerdown", pointerDown);
    window.addEventListener("pointermove", pointerMove);
    window.addEventListener("pointerup", pointerUp);
    window.addEventListener("pointercancel", pointerUp);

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
      paper.removeEventListener("pointerdown", pointerDown);
      window.removeEventListener("pointermove", pointerMove);
      window.removeEventListener("pointerup", pointerUp);
      window.removeEventListener("pointercancel", pointerUp);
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
