/**
 * A process diagram in the manner of an old newspaper explainer: boxed steps
 * joined by ink arrows. Runs across on wide columns and down on narrow ones.
 */
export type FlowStep = { label: string; note?: string };

export function Flow({ title, steps, caption, className = "" }: { title: string; steps: FlowStep[]; caption?: string; className?: string }) {
  return (
    <figure className={`flow ${className}`}>
      <p className="flow-title">{title}</p>
      <ol className="flow-steps">
        {steps.map((s, i) => (
          <li key={s.label} className="flow-step">
            <span className="flow-n">{i + 1}</span>
            <span className="flow-label">{s.label}</span>
            {s.note && <span className="flow-note">{s.note}</span>}
          </li>
        ))}
      </ol>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
