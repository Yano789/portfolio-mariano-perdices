import Link from "next/link";
import { projects } from "@/data/projects";
import { experience } from "@/data/profile";

/**
 * The back-page index, as in a printed paper: every skill, and the stories
 * where it was used. Built from project tags and the internship's tools.
 */
export function SkillIndex() {
  const entries = new Map<string, { label: string; href: string }[]>();
  const add = (skill: string, label: string, href: string) => {
    const list = entries.get(skill) ?? [];
    if (!list.some((x) => x.href === href)) list.push({ label, href });
    entries.set(skill, list);
  };
  projects.forEach((p) => p.tags.forEach((t) => add(t, p.title, `/work/${p.slug}`)));
  experience.forEach((x) => x.skills.forEach((s) => add(s, x.org.split(" ")[0], "/#work")));
  const sorted = [...entries.entries()].sort((a, b) => a[0].localeCompare(b[0], "en", { sensitivity: "base" }));

  return (
    <section className="skill-index" aria-labelledby="skill-index-title">
      <h2 id="skill-index-title" className="col-head">Index of skills</h2>
      <p className="skill-index-note">Every tool in this edition, and the pages where it was put to work.</p>
      <ul>
        {sorted.map(([skill, refs]) => (
          <li key={skill}>
            <span className="si-skill">{skill}</span>
            <span className="si-dots" aria-hidden="true" />
            <span className="si-refs">
              {refs.map((r, i) => (
                <span key={r.href}>
                  {i > 0 && ", "}
                  <Link href={r.href}>{r.label}</Link>
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
