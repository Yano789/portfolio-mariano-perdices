/** A four-panel strip, drawn in plain SVG line art. Original gag about automating a five-minute task. */
function Figure({ x = 60, mood = "neutral" }: { x?: number; mood?: "neutral" | "happy" | "tired" }) {
  const mouth =
    mood === "happy" ? "M -6 4 Q 0 10 6 4" : mood === "tired" ? "M -6 7 Q 0 3 6 7" : "M -5 6 L 5 6";
  return (
    <g transform={`translate(${x} 70)`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <circle cx="0" cy="0" r="16" />
      <circle cx="-6" cy="-3" r="1.4" fill="currentColor" />
      <circle cx="6" cy="-3" r="1.4" fill="currentColor" />
      {mood === "tired" && <path d="M -10 -8 L -3 -6 M 10 -8 L 3 -6" />}
      <path d={mouth} />
      <path d="M -14 -9 Q -6 -22 4 -17 Q 12 -20 15 -8" />
      <path d="M 0 16 L 0 58 M 0 28 L -18 44 M 0 28 L 22 38 M 0 58 L -12 84 M 0 58 L 12 84" />
    </g>
  );
}

function Desk() {
  return (
    <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M 70 118 L 190 118 M 82 118 L 82 156 M 178 118 L 178 156" />
      <rect x="112" y="86" width="46" height="30" rx="2" />
      <path d="M 104 118 L 166 118" />
    </g>
  );
}

const panels = [
  { caption: "Monday, 9:00 a.m.", say: "This report takes five minutes by hand.", mood: "neutral" as const, extra: null },
  { caption: "9:01 a.m.", say: "…or I could automate it.", mood: "happy" as const, extra: "idea" },
  { caption: "3:00 p.m.", say: "Almost there.", mood: "tired" as const, extra: "clock" },
  { caption: "3:01 p.m.", say: "Done in zero minutes. Net saving: minus six hours.", mood: "happy" as const, extra: "spark" },
];

export function Comic() {
  return (
    <figure className="comic">
      <div className="comic-strip">
        {panels.map((p, i) => (
          <div className="panel" key={i}>
            <span className="panel-cap">{p.caption}</span>
            <svg viewBox="0 0 220 170" role="img" aria-label={`Panel ${i + 1}: ${p.say}`}>
              <Desk />
              <Figure mood={p.mood} />
              {p.extra === "idea" && (
                <g stroke="currentColor" strokeWidth="2" fill="none">
                  <circle cx="60" cy="22" r="9" />
                  <path d="M 56 33 L 64 33 M 47 12 L 42 7 M 73 12 L 78 7 M 60 6 L 60 0" />
                </g>
              )}
              {p.extra === "clock" && (
                <g stroke="currentColor" strokeWidth="2" fill="none">
                  <circle cx="185" cy="30" r="16" />
                  <path d="M 185 30 L 185 20 M 185 30 L 193 34" />
                </g>
              )}
              {p.extra === "spark" && (
                <g stroke="currentColor" strokeWidth="2" fill="none">
                  <path d="M 135 70 L 135 58 M 125 74 L 117 66 M 145 74 L 153 66" />
                </g>
              )}
            </svg>
            <p className="bubble">{p.say}</p>
          </div>
        ))}
      </div>
      <figcaption>
        <strong>&ldquo;Automation.&rdquo;</strong> Drawn for the Chronicle. Any resemblance to real internships is entirely intentional.
      </figcaption>
    </figure>
  );
}
