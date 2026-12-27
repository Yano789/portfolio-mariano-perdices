import type { Metadata } from "next";
import Link from "next/link";
import { person, experience, education, honors, certifications, skills, leadership, languages } from "@/data/profile";
import { projects, teammates } from "@/data/projects";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Résumé",
  description: `${person.name}: the one-page résumé edition of The Perdices Paper.`,
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  const [fluent, ...beginner] = languages;
  return (
    <main className="rs">
      <div className="rs-tools">
        <Link href="/" className="rs-back">← Back to the paper</Link>
        <PrintButton />
      </div>
      <article className="rs-sheet">
        <header className="rs-head">
          <p className="rs-motto">The Perdices Paper · Résumé edition</p>
          <h1 className="rs-name">{person.name}</h1>
          <p className="rs-line">
            Computer Science and Design, SUTD, graduating 2027 · {person.location} ·{" "}
            <a href={`mailto:${person.email}`}>{person.email}</a> ·{" "}
            {person.links.map((l, i) => (
              <span key={l.href}>
                {i > 0 && " · "}
                <a href={l.href}>{l.href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>
              </span>
            ))}
          </p>
          <p className="rs-dek">{person.intro} {person.availability}</p>
        </header>

        <div className="rs-cols">
          <section>
            <h2>Experience</h2>
            {experience.map((x) => (
              <div className="rs-item" key={x.org}>
                <h3>{x.role}, {x.org}</h3>
                <p className="rs-meta">{x.start} to {x.end} · {x.place}</p>
                <ul>
                  {x.points.map((pt) => <li key={pt}>{pt}</li>)}
                </ul>
              </div>
            ))}

            <h2>Projects</h2>
            {projects.map((p) => {
              const team = teammates(p.slug);
              return (
                <div className="rs-item" key={p.slug}>
                  <h3>{p.title} <span className="rs-meta-inline">{p.year} · {p.myRole}</span></h3>
                  <p>{p.summary}</p>
                  {team && <p className="rs-meta">With {team}.</p>}
                </div>
              );
            })}

            <h2>Leadership</h2>
            <ul className="rs-list">
              {leadership.map((l) => (
                <li key={l.role + l.when}>{l.role}, {l.org}, {l.when}.</li>
              ))}
            </ul>
            <h2>Languages</h2>
            <p>{fluent} (fluent); {beginner.join(" and ")} (beginner).</p>
          </section>

          <section>
            <h2>Education</h2>
            {education.map((e) => (
              <div className="rs-item" key={e.school}>
                <h3>{e.school}</h3>
                <p className="rs-meta">{e.detail}. {e.when}.</p>
              </div>
            ))}

            <h2>Honours</h2>
            <ul className="rs-list">
              {honors.map((h) => (
                <li key={h.title}><strong>{h.year}</strong> {h.title}, {h.by}{h.with ? `, with ${h.with}` : ""}.</li>
              ))}
            </ul>

            <h2>Certificates</h2>
            <ul className="rs-list">
              {certifications.map((c) => (
                <li key={c.title}>{c.title}, {c.by}, {c.year}.</li>
              ))}
            </ul>


            <h2>Skills</h2>
            <ul className="rs-list">
              {skills.map((s) => (
                <li key={s.group}><strong>{s.group}:</strong> {s.items.join(", ")}.</li>
              ))}
            </ul>

          </section>
        </div>
        <footer className="rs-foot">Full stories, photographs and project write-ups at mariano-perdices.vercel.app</footer>
      </article>
    </main>
  );
}
