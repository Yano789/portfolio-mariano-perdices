/**
 * A paper page curl, the way ebook readers draw it.
 *
 * The turning page is folded along a crease: the perpendicular bisector between
 * the page corner being lifted (C) and the point it has been pulled to (P).
 * The part of the page on the spine side of the crease stays flat; the part on
 * the corner side is reflected across the crease and shows the back of the
 * paper, with the page underneath revealed where the flap has lifted away.
 * Everything is clip-paths and one reflection matrix, so it runs anywhere,
 * iPhone Safari included.
 */

type Pt = { x: number; y: number };

export type Curl = {
  /** Draw the fold with the lifted corner pulled to P (stage coordinates). */
  draw: (p: Pt) => void;
  /** The corner being lifted. */
  corner: Pt;
  width: number;
  height: number;
  remove: () => void;
};

const sub = (a: Pt, b: Pt): Pt => ({ x: a.x - b.x, y: a.y - b.y });
const len = (a: Pt) => Math.hypot(a.x, a.y);

/** The part of a rectangle on one side of a line (Sutherland-Hodgman against one half-plane). */
function clipRect(w: number, h: number, m: Pt, n: Pt, keepPositive: boolean): Pt[] {
  const pts: Pt[] = [
    { x: 0, y: 0 },
    { x: w, y: 0 },
    { x: w, y: h },
    { x: 0, y: h },
  ];
  const side = (p: Pt) => ((p.x - m.x) * n.x + (p.y - m.y) * n.y) * (keepPositive ? 1 : -1);
  const out: Pt[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const sa = side(a);
    const sb = side(b);
    if (sa >= 0) out.push(a);
    if ((sa >= 0) !== (sb >= 0)) {
      const t = sa / (sa - sb);
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
    }
  }
  return out;
}

const poly = (pts: Pt[]) =>
  pts.length < 3 ? "polygon(0 0, 0 0, 0 0)" : `polygon(${pts.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(", ")})`;

/** A copy of a page, frozen at its scroll position. */
function copyOf(page: HTMLElement): HTMLElement {
  const inner = page.cloneNode(true) as HTMLElement;
  // Ids must stay unique on the real page; SVGs keep theirs so their patterns still resolve.
  inner.querySelectorAll<HTMLElement>("[id]").forEach((el) => {
    if (!el.closest("svg")) el.removeAttribute("id");
  });
  inner.removeAttribute("id");
  // Only what is on screen needs copying: drop the page's blocks that start below the fold,
  // so a long page turns as quickly as a short one.
  const fold = page.scrollTop + page.clientHeight;
  const blocks = Array.from(page.children) as HTMLElement[];
  const copies = Array.from(inner.children);
  blocks.forEach((el, i) => {
    if (el.offsetParent === page && el.offsetTop > fold) copies[i]?.remove();
  });
  inner.setAttribute("aria-hidden", "true");
  inner.classList.add("curl-copy");
  const cs = getComputedStyle(page);
  Object.assign(inner.style, {
    padding: cs.padding,
    width: "100%",
    height: "100%",
    margin: "0",
    overflow: "hidden",
    transform: "none",
  });
  return inner;
}

/** Copies sit inside a stand-in `.paper`, so every `.paper > .page` rule lays them out exactly like the real page. */
function inPaper(copy: HTMLElement): HTMLElement {
  const holder = document.createElement("div");
  holder.className = "paper curl-paper";
  holder.append(copy);
  return holder;
}

const div = (cls: string) => {
  const d = document.createElement("div");
  d.className = cls;
  return d;
};

/**
 * Lay a curl over the paper for `page` (the leaf being turned).
 * `fromBottom` picks which corner lifts: the one nearer the reader's grip.
 */
export function createCurl(paper: HTMLElement, page: HTMLElement, fromBottom: boolean): Curl {
  const r = paper.getBoundingClientRect();
  const W = r.width;
  const H = r.height;
  const C: Pt = { x: W, y: fromBottom ? H : 0 };
  const spine: Pt = { x: 0, y: C.y };
  const spineFar: Pt = { x: 0, y: H - C.y };
  const diag = Math.hypot(W, H);

  const stage = div("curl-stage");
  Object.assign(stage.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${W}px`, height: `${H}px` });

  // Where the flap has lifted: the next page shows here, darkened near the crease.
  const reveal = div("curl-reveal");
  const revealShade = div("curl-strip curl-strip-reveal");
  reveal.append(revealShade);

  // The flat part of the turning page.
  const leaf = div("curl-leaf");
  const leafCopy = copyOf(page);
  const leafShade = div("curl-strip curl-strip-leaf");
  leaf.append(inPaper(leafCopy), leafShade);

  // The folded-over flap: the back of the same sheet, its print faintly showing through.
  const flapWrap = div("curl-flap-wrap");
  const flap = div("curl-flap");
  const flapCopy = copyOf(page);
  flapCopy.classList.add("curl-showthrough");
  const flapShade = div("curl-strip curl-strip-flap");
  flap.append(inPaper(flapCopy), flapShade);
  flapWrap.append(flap);

  stage.append(reveal, leaf, flapWrap);
  document.body.appendChild(stage);
  leafCopy.scrollTop = page.scrollTop;
  flapCopy.scrollTop = page.scrollTop;

  const placeStrip = (el: HTMLElement, m: Pt, theta: number, thick: number) => {
    Object.assign(el.style, {
      left: `${m.x}px`,
      top: `${m.y}px`,
      width: `${diag * 2.2}px`,
      height: `${thick * 2}px`,
      transform: `translate(-50%, -50%) rotate(${theta}rad)`,
    });
  };

  const draw = (raw: Pt) => {
    // Paper can't stretch: keep P within reach of both spine corners.
    let p = { ...raw };
    const fromSpine = sub(p, spine);
    if (len(fromSpine) > W) p = { x: spine.x + (fromSpine.x * W) / len(fromSpine), y: spine.y + (fromSpine.y * W) / len(fromSpine) };
    const fromFar = sub(p, spineFar);
    if (len(fromFar) > diag) p = { x: spineFar.x + (fromFar.x * diag) / len(fromFar), y: spineFar.y + (fromFar.y * diag) / len(fromFar) };

    const cp = sub(C, p);
    const dist = len(cp);
    if (dist < 0.5) {
      leaf.style.clipPath = "none";
      reveal.style.clipPath = flap.style.clipPath = poly([]);
      return;
    }
    const n = { x: cp.x / dist, y: cp.y / dist }; // points towards the lifted corner
    const m = { x: (C.x + p.x) / 2, y: (C.y + p.y) / 2 }; // a point on the crease
    const d = { x: -n.y, y: n.x }; // along the crease
    const theta = Math.atan2(d.y, d.x);

    const flat = clipRect(W, H, m, n, false);
    const lifted = clipRect(W, H, m, n, true);
    leaf.style.clipPath = poly(flat);
    reveal.style.clipPath = poly(lifted);
    flap.style.clipPath = poly(lifted);

    // Reflect across the crease: R = 2ddᵀ − I, then shift so the crease stays put.
    const a = 2 * d.x * d.x - 1;
    const b = 2 * d.x * d.y;
    const c = b;
    const e = 2 * d.y * d.y - 1;
    const tx = m.x - (a * m.x + c * m.y);
    const ty = m.y - (b * m.x + e * m.y);
    flap.style.transform = `matrix(${a}, ${b}, ${c}, ${e}, ${tx}, ${ty})`;

    // Shading widens as the fold opens.
    const thick = Math.max(18, Math.min(dist * 0.35, 200));
    placeStrip(revealShade, m, theta, thick);
    placeStrip(leafShade, m, theta, Math.max(10, thick * 0.45));
    placeStrip(flapShade, m, theta, thick);
  };

  draw(C);
  return { draw, corner: C, width: W, height: H, remove: () => stage.remove() };
}
