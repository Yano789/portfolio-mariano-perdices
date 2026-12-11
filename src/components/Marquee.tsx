"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import type { WireItem } from "@/data/wire";

type Props = { items: (string | WireItem)[]; label?: string; speed?: number };

function Logo({ item }: { item: WireItem }) {
  if (item.mark === "microsoft") {
    return (
      <svg className="marquee-logo" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M1 1h10.5v10.5H1zM12.5 1H23v10.5H12.5zM1 12.5h10.5V23H1zM12.5 12.5H23V23H12.5z" />
      </svg>
    );
  }
  if (!item.path) return null;
  return (
    <svg className="marquee-logo" viewBox="0 0 24 24" aria-hidden="true">
      <path d={item.path} />
    </svg>
  );
}

/**
 * A wire-service ticker. It drifts on its own, and you can take hold of it:
 * drag with the mouse, or swipe with a finger, and it picks up again after you let go.
 * The list is printed twice so the loop has no seam.
 */
export function Marquee({ items, label = "Skills", speed = 0.5 }: Props) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let held = false;
    let hovering = false;
    let resumeAt = 0;
    let pos = el.scrollLeft;
    let startX = 0;
    let startPos = 0;
    let moved = false;

    const half = () => el.scrollWidth / 2;
    const wrap = (x: number) => {
      const h = half();
      if (h <= 0) return x;
      return ((x % h) + h) % h;
    };

    const tick = (t: number) => {
      if (!held && !hovering && !still && t > resumeAt) {
        pos = wrap(pos + speed);
        el.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Mouse and pen: click and drag. Touch scrolls natively, so we only watch it.
    const down = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        held = true;
        return;
      }
      held = true;
      moved = false;
      startX = e.clientX;
      startPos = el.scrollLeft;
      el.setPointerCapture(e.pointerId);
      el.classList.add("grabbing");
    };
    const move = (e: PointerEvent) => {
      if (!held || e.pointerType === "touch") return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      pos = wrap(startPos - dx);
      el.scrollLeft = pos;
    };
    const up = (e: PointerEvent) => {
      held = false;
      resumeAt = performance.now() + 1500;
      el.classList.remove("grabbing");
      if (e.pointerType !== "touch" && el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
    };
    const onScroll = () => {
      // Keep our position in step with native swipes and wheel scrolling, and keep the loop seamless.
      if (held || hovering) {
        const w = wrap(el.scrollLeft);
        if (Math.abs(w - el.scrollLeft) > 1) el.scrollLeft = w;
        pos = w;
      }
    };
    const enter = () => (hovering = true);
    const leave = () => {
      hovering = false;
      resumeAt = performance.now() + 600;
    };
    const click = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("touchend", () => (resumeAt = performance.now() + 1500), { passive: true });
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    el.addEventListener("click", click, true);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
      el.removeEventListener("click", click, true);
    };
  }, [speed]);

  const run = (copy: number) => (
    <ul className="marquee-run" aria-hidden={copy === 1 || undefined}>
      {items.map((raw, i) => {
        const item: WireItem = typeof raw === "string" ? { name: raw } : raw;
        const style = item.hex ? ({ ["--brand" as string]: `#${item.hex}` } as CSSProperties) : undefined;
        return (
          <li key={`${copy}-${item.name}-${i}`} style={style} className={item.path || item.mark ? "has-logo" : undefined}>
            <Logo item={item} />
            {item.name}
            <span className="marquee-star" aria-hidden="true">✦</span>
          </li>
        );
      })}
    </ul>
  );

  return (
    <div className="marquee" ref={track} tabIndex={0} aria-label={`${label}, drag or swipe to scroll`}>
      <div className="marquee-inner">
        {run(0)}
        {run(1)}
      </div>
    </div>
  );
}
