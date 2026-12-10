"use client";

import { useEffect } from "react";

/**
 * A small client island for the two things the static pages can't do on their own.
 * Nothing here animates: a printed page doesn't move.
 *
 * - nav a[href^="/#"] gets aria-current while its section is on screen.
 * - The root gets `scrolled` once the front-page nameplate is out of view,
 *   so the small flag in the top bar can appear.
 */
export function ScrollFX() {
  useEffect(() => {
    const root = document.documentElement;

    const links = new Map<string, HTMLAnchorElement[]>();
    document.querySelectorAll<HTMLAnchorElement>('nav a[href^="/#"]').forEach((a) => {
      const id = a.getAttribute("href")!.slice(2);
      links.set(id, [...(links.get(id) ?? []), a]);
    });
    const navIO = new IntersectionObserver(
      (entries) => {
        // On phones the paper turns sideways and FlipFolio keeps the nav in step instead.
        if (document.querySelector(".paper") && window.matchMedia("(max-width: 720px)").matches) return;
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

    const onScroll = () => root.classList.toggle("scrolled", window.scrollY > 240);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      navIO.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
