type Props = { items: string[]; reverse?: boolean; className?: string };

/** An endless ticker. It drifts on its own and leans with scroll speed (see --vel in ScrollFX). */
export function Marquee({ items, reverse, className = "" }: Props) {
  const run = (hidden: boolean) => (
    <ul className="marquee-run" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li key={`${item}-${i}`}>
          {item}
          <span className="marquee-star" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className={`marquee${reverse ? " reverse" : ""} ${className}`}>
      <div className="marquee-inner">
        {run(false)}
        {run(true)}
      </div>
    </div>
  );
}
