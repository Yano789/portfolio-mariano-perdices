/**
 * A small horizontal bar chart set like a newspaper statistics box:
 * ruled rows, figures in mono, bars in a halftone screen with the
 * highlighted row in solid ink.
 */
export type Bar = { label: string; value: number; display?: string; highlight?: boolean };

export function BarChart({
  title,
  bars,
  max,
  caption,
  source,
  className = "",
}: {
  title: string;
  bars: Bar[];
  max?: number;
  caption?: string;
  source?: string;
  className?: string;
}) {
  const top = max ?? Math.max(...bars.map((b) => b.value));
  return (
    <figure className={`bar-chart ${className}`}>
      <p className="chart-title">{title}</p>
      <ul>
        {bars.map((b) => (
          <li key={b.label} className={b.highlight ? "hi" : undefined}>
            <span className="bar-label">{b.label}</span>
            <span className="bar-track">
              <span className="bar-fill" style={{ width: `${(b.value / top) * 100}%` }} />
            </span>
            <span className="bar-value">{b.display ?? b.value}</span>
          </li>
        ))}
      </ul>
      {(caption || source) && (
        <figcaption>
          {caption} {source && <span className="chart-source">Source: {source}</span>}
        </figcaption>
      )}
    </figure>
  );
}
