"use client";

import { useEffect } from "react";

/**
 * One small client island that drives every scroll and pointer effect on the site,
 * so the pages themselves stay server-rendered. It works through data attributes:
 *
 * - [data-reveal]     gets `is-in` the first time it enters the viewport.
 * - [data-count]      counts up from 0 to its value when revealed.
 * - [data-progress]   gets `--p` (0 to 1) as it travels through the viewport.
 * - [data-hscroll]    pins its child and scrolls the track sideways (desktop only).
 * - [data-tilt]       tilts towards the pointer and moves a glare highlight.
 * - [data-spotlight]  gets `--mx` / `--my` so a glow can follow the pointer.
 * - nav a[href^="/#"] gets aria-current while its section is on screen.
 *
 * The root also gets `--sy` (scroll in px), `--scroll` (page progress 0 to 1) and
 * `--vel` (smoothed scroll velocity, -1 to 1) for parallax, the progress bar and the marquee.
 * With prefers-reduced-motion everything is shown at rest and nothing moves.
 */
export function ScrollFX() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const desktop = window.matchMedia("(min-width: 901px)");
    root.classList.add("fx");

    // ---------- Reveal + counters ----------
    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      if (reduce || !Number.isFinite(target)) {
        el.textContent = String(target);
        return;
      }
      const start = performance.now();
      const dur = 1400;
      const step = (t: number) => {
        const k = Math.min(1, (t - start) / dur);
        const eased = 1 - Math.pow(1 - k, 4);
        el.textContent = String(Math.round(target * eased));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const revealIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          el.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
          if (el.dataset.count) countUp(el);
          revealIO.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => revealIO.observe(el));

    // ---------- Active nav link ----------
    const links = new Map<string, HTMLAnchorElement[]>();
    document.querySelectorAll<HTMLAnchorElement>('nav a[href^="/#"]').forEach((a) => {
      const id = a.getAttribute("href")!.slice(2);
      links.set(id, [...(links.get(id) ?? []), a]);
    });
    const navIO = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const as = links.get(e.target.id) ?? [];
          as.forEach((a) => (e.isIntersecting ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((_, id) => {
      const s = document.getElementById(id);
      if (s) navIO.observe(s);
    });

    if (reduce) {
      return () => {
        revealIO.disconnect();
        navIO.disconnect();
      };
    }

    // ---------- Horizontal pinned gallery ----------
    const hscrolls = [...document.querySelectorAll<HTMLElement>("[data-hscroll]")];
    const measureH = () => {
      for (const outer of hscrolls) {
        const track = outer.querySelector<HTMLElement>("[data-track]");
        if (!track) continue;
        if (!desktop.matches) {
          outer.style.height = "";
          outer.classList.remove("is-pinned");
          track.style.transform = "";
          continue;
        }
        outer.classList.add("is-pinned");
        const dist = Math.max(0, track.scrollWidth - window.innerWidth);
        outer.dataset.dist = String(dist);
        outer.style.height = `${window.innerHeight + dist}px`;
      }
    };
    measureH();

    // ---------- Scroll loop ----------
    const progressEls = [...document.querySelectorAll<HTMLElement>("[data-progress]")];
    let lastY = window.scrollY;
    let vel = 0;
    let raf = 0;
    let running = false;

    const frame = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const max = Math.max(1, document.documentElement.scrollHeight - vh);
      vel += (Math.max(-60, Math.min(60, y - lastY)) / 60 - vel) * 0.12;
      lastY = y;

      root.style.setProperty("--sy", y.toFixed(1));
      root.style.setProperty("--scroll", (y / max).toFixed(4));
      root.style.setProperty("--vel", vel.toFixed(3));

      for (const el of progressEls) {
        const r = el.getBoundingClientRect();
        const p = (vh - r.top) / (vh + r.height);
        el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
      }

      for (const outer of hscrolls) {
        if (!outer.classList.contains("is-pinned")) continue;
        const track = outer.querySelector<HTMLElement>("[data-track]");
        const dist = Number(outer.dataset.dist ?? 0);
        const r = outer.getBoundingClientRect();
        const k = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
        if (track) track.style.transform = `translate3d(${(-k * dist).toFixed(1)}px,0,0)`;
        outer.style.setProperty("--hp", k.toFixed(4));
      }

      // Keep running while velocity settles, then sleep until the next scroll.
      if (Math.abs(vel) > 0.002) {
        raf = requestAnimationFrame(frame);
      } else {
        root.style.setProperty("--vel", "0");
        running = false;
      }
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    const onResize = () => {
      measureH();
      kick();
    };
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize);
    desktop.addEventListener("change", onResize);
    // Images can change the track width once they load.
    window.addEventListener("load", onResize);
    running = true;
    frame();

    // ---------- Pointer: tilt + spotlight ----------
    const fine = window.matchMedia("(pointer: fine)").matches;
    const onMove = (ev: PointerEvent) => {
      const t = ev.target as Element | null;
      const spot = t?.closest<HTMLElement>("[data-spotlight]");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${ev.clientX - r.left}px`);
        spot.style.setProperty("--my", `${ev.clientY - r.top}px`);
      }
      const card = t?.closest<HTMLElement>("[data-tilt]");
      if (card) {
        const r = card.getBoundingClientRect();
        const x = (ev.clientX - r.left) / r.width;
        const y = (ev.clientY - r.top) / r.height;
        card.style.setProperty("--rx", `${((0.5 - y) * 8).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${((x - 0.5) * 10).toFixed(2)}deg`);
        card.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
        card.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
      }
    };
    const onLeave = (ev: PointerEvent) => {
      const card = (ev.target as Element | null)?.closest?.<HTMLElement>("[data-tilt]");
      if (card && !card.contains(ev.relatedTarget as Node)) {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      }
    };
    // ---------- Cursor follower: a soft ring that trails the pointer and grows over links ----------
    let cursor: HTMLDivElement | null = null;
    let cx = -100, cy = -100, tx = -100, ty = -100, craf = 0, cmoving = false;
    const cursorFrame = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cursor!.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0)`;
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.3) craf = requestAnimationFrame(cursorFrame);
      else cmoving = false;
    };
    const onCursor = (ev: PointerEvent) => {
      if (!cursor) return;
      tx = ev.clientX;
      ty = ev.clientY;
      const t = ev.target as Element | null;
      cursor.classList.toggle("is-link", !!t?.closest("a, button"));
      cursor.classList.toggle("is-card", !!t?.closest("[data-tilt]"));
      cursor.classList.add("is-on");
      if (!cmoving) {
        cmoving = true;
        craf = requestAnimationFrame(cursorFrame);
      }
    };
    const hideCursor = () => cursor?.classList.remove("is-on");

    if (fine) {
      document.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerout", onLeave, { passive: true });
      cursor = document.createElement("div");
      cursor.className = "cursor";
      cursor.setAttribute("aria-hidden", "true");
      cursor.innerHTML = "<span>View</span>";
      document.body.appendChild(cursor);
      document.addEventListener("pointermove", onCursor, { passive: true });
      document.documentElement.addEventListener("pointerleave", hideCursor);
    }

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(craf);
      cursor?.remove();
      document.removeEventListener("pointermove", onCursor);
      document.documentElement.removeEventListener("pointerleave", hideCursor);
      revealIO.disconnect();
      navIO.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
      desktop.removeEventListener("change", onResize);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onLeave);
    };
  }, []);

  return null;
}
