import Image from "next/image";
import type { PressPhoto } from "@/data/press";

/** A newspaper photo: halftone print with a numbered caption. */
export function PressFigure({ photo, fig, className = "" }: { photo: PressPhoto; fig?: string; className?: string }) {
  return (
    <figure className={`press-fig ${className}`}>
      <div className="halftone">
        <Image src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} sizes="(max-width: 900px) 100vw, 40vw" />
      </div>
      <figcaption>
        {fig && <strong>{fig}</strong>} {photo.caption}
      </figcaption>
    </figure>
  );
}
