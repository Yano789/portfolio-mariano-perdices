import { siGithub, siGmail, siNextdotjs, siVercel } from "simple-icons";

// Brand marks from Simple Icons (CC0). LinkedIn and a plain calendar aren't in that set,
// so they get simple drawn glyphs instead.
const paths: Record<string, string> = {
  github: siGithub.path,
  calendar:
    "M7 2h2v2h6V2h2v2h3a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3zM5 9v10h14V9zm2 2h3v3H7z",
  nextjs: siNextdotjs.path,
  vercel: siVercel.path,
  linkedin:
    "M3 3h18v18H3zM6.2 9.6V18h2.6V9.6zm1.3-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM10.6 9.6V18h2.6v-4.4c0-1.2.5-2 1.6-2s1.4.8 1.4 2V18h2.6v-4.9c0-2.4-1.2-3.7-3.2-3.7-1.2 0-2 .6-2.4 1.2V9.6z",
  email: siGmail.path,
};

export type BrandName = keyof typeof paths;

/** Small inline brand mark, inked in currentColor. */
export function Brand({ name, className = "brand" }: { name: string; className?: string }) {
  const d = paths[name.toLowerCase()];
  if (!d) return null;
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fillRule="evenodd">
      <path d={d} />
    </svg>
  );
}
