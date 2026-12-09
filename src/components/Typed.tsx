/** A wire line listing what Yano builds. Printed, so it holds still. */
export function Typed({ prefix, words }: { prefix: string; words: string[] }) {
  const items = words.map((w) => w.replace(/\.$/, ""));
  const list = items.length > 1 ? `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}` : items[0];
  return (
    <p className="typed">
      {prefix} <span className="typed-word">{list}.</span>
    </p>
  );
}
