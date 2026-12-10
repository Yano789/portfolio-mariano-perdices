import type { PhotoSlot } from "@/data/press";

/**
 * A newspaper photo slot. Until a photo arrives it prints as a hatched
 * "photo to come" box carrying the brief, so the layout keeps its rhythm.
 */
export function PressFigure({ slot, fig, className = "" }: { slot: PhotoSlot; fig?: string; className?: string }) {
  return (
    <figure className={`press-fig ratio-${slot.ratio} ${className}`}>
      <div className="slot" role="img" aria-label={`Photo to come: ${slot.shot}`}>
        <span className="slot-tag">Photo to come</span>
        <span className="slot-shot">{slot.shot}</span>
        <span className="slot-brief">{slot.brief}</span>
      </div>
      <figcaption>
        {fig && <strong>{fig}</strong>} {slot.caption}
      </figcaption>
    </figure>
  );
}
