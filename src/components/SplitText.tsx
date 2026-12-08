/** Splits text into per-letter spans so CSS can stagger them in (see .split in globals.css). */
export function SplitText({ text, offset = 0 }: { text: string; offset?: number }) {
  return (
    <span className="split" aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} className="ch" aria-hidden="true" style={{ ["--i" as string]: i + offset }}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}
