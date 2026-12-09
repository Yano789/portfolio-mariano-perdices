type Props = { items: string[]; reverse?: boolean; className?: string };

/** A printed wire line: every item set in a row, separated by stars. */
export function Marquee({ items, className = "" }: Props) {
  return (
    <div className={`marquee ${className}`}>
      <ul className="marquee-run">
        {items.map((item, i) => (
          <li key={`${item}-${i}`}>
            {item}
            {i < items.length - 1 && <span className="marquee-star" aria-hidden="true">✦</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
