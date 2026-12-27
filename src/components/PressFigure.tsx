import type { PhotoSlot } from "@/data/press";
import type { CSSProperties } from "react";

/**
 * A newspaper photo slot. Until a photo arrives it prints as a hatched
 * "photo to come" box carrying the brief, so the layout keeps its rhythm.
 * Once a slot has a `src`, the picture prints in the same frame, inked like
 * a halftone plate, with the credit after the caption.
 */
export function PressFigure({ slot, fig, className = "", crop = false }: { slot: PhotoSlot; fig?: string; className?: string; crop?: boolean }) {
  // Photos print whole, at their own shape, so nobody in the frame is cut off.
  const whole = !crop && slot.size;
  return (
    <figure className={`press-fig ratio-${slot.ratio} ${slot.src ? "has-photo" : ""} ${className}`}>
      {slot.src ? (
        <div
          className={`slot photo${whole ? " whole" : ""}`}
          style={whole ? ({ "--ar": `${slot.size![0]} / ${slot.size![1]}` } as CSSProperties) : undefined}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={slot.src}
            alt={slot.caption}
            loading="lazy"
            decoding="async"
            style={!whole && slot.focus ? { objectPosition: slot.focus } : undefined}
          />
        </div>
      ) : (
        <div className="slot" role="img" aria-label={`Photo to come: ${slot.shot}`}>
          <span className="slot-tag">Photo to come</span>
          <span className="slot-shot">{slot.shot}</span>
          <span className="slot-brief">{slot.brief}</span>
        </div>
      )}
      <figcaption>
        {fig && <strong>{fig}</strong>} {slot.caption}
        {slot.credit && <span className="photo-credit"> {/^AI /.test(slot.credit) ? "" : "Photo: "}{slot.credit}.</span>}
      </figcaption>
    </figure>
  );
}
