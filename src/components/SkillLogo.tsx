import type { WireItem } from "@/data/wire";

/** A tool's logo as a small inline SVG, inked in currentColor. */
export function SkillLogo({ item, className = "skill-logo" }: { item: WireItem; className?: string }) {
  if (item.mark === "microsoft") {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path d="M1 1h10.5v10.5H1zM12.5 1H23v10.5H12.5zM1 12.5h10.5V23H1zM12.5 12.5H23V23H12.5z" />
      </svg>
    );
  }
  if (!item.path) return null;
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d={item.path} />
    </svg>
  );
}
