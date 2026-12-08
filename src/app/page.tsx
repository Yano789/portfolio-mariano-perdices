import Link from "next/link";
import Image from "next/image";
import { TopBar } from "@/components/TopBar";
import { Contact } from "@/components/Contact";
import { Timeline } from "@/components/Timeline";
import { Marquee } from "@/components/Marquee";
import { SplitText } from "@/components/SplitText";
import { LocalTime } from "@/components/LocalTime";
import { Typed } from "@/components/Typed";
import { person, experience, leadership, education, honors, certifications, skills, site } from "@/data/profile";
import { projects } from "@/data/projects";

// Philippines, Singapore, the US (Berkeley) and Spain (IE University), from `education`.
const COUNTRIES_STUDIED = 4;

const stats = [
  { value: projects.length, label: "Projects shipped" },
  { value: experience.length, label: "Internships" },
  { value: honors.length + certifications.length, label: "Awards and certificates" },
  { value: COUNTRIES_STUDIED, label: "Countries studied in" },
];

function SectionHead({ index, id, title, children }: { index: string; id: string; title: string; children: React.ReactNode }) {
  return (
    <div className="section-head" data-reveal>
      <div className="section-label">
        <span className="section-index">{index}</span>
        <h2 id={id}>
          <span className="mask"><span>{title}</span></span>
        </h2>
      </div>
      <p>{children}</p>
    </div>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    alternateName: person.nickname,
    url: site.url,
    image: `${site.url}${person.avatar}`,
    jobTitle: "Computer Science and Design student",
    alumniOf: education.map((e) => e.school),
    sameAs: person.links.map((l) => l.href),
  };

  const allSkills = skills.flatMap((s) => s.items);
  const half = Math.ceil(allSkills.length / 2);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TopBar />
      <main id="main">
        <section className="hero" data-spotlight>
          <div className="hero-bg" aria-hidden="true">
            <span className="blob b1" />
            <span className="blob b2" />
            <span className="blob b3" />
            <span className="hero-grid" />
            <span className="hero-spot" />
          </div>

          <div className="wrap hero-inner">
            <p className="eyebrow">
              <span className="status">Open to work in {person.location}</span>
              <span className="eyebrow-sep" aria-hidden="true" />
              <span>Computer Science and Design, SUTD</span>
            </p>
            <h1 className="hero-title">
              <SplitText text="Mariano" />
              <span className="surname">
                <SplitText text="Perdices" offset={7} />
              </span>
            </h1>
            <Typed prefix="I build" words={["machine learning models.", "AI apps.", "tools that automate busywork.", "things people enjoy using."]} />
            <div className="hero-meta">
              <p className="hero-intro">
                Hi, I&rsquo;m <strong>Yano</strong>. {person.intro}
              </p>
              <div className="hero-side">
                <div className="avatar-ring">
                  <Image className="avatar" src={person.avatar} alt="Portrait of Mariano Perdices" width={176} height={176} priority />
                </div>
              </div>
            </div>
            <div className="actions hero-actions">
              <a className="btn primary" href={`mailto:${person.email}`}>
                Email me <span aria-hidden="true">→</span>
              </a>
              <a className="btn ghost" href={person.calendar} target="_blank" rel="noreferrer">Book a call</a>
              {person.links.map((l) => (
                <a key={l.href} className="btn ghost" href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
              ))}
            </div>
          </div>

          <a className="scroll-cue" href="#highlights" aria-label="Scroll to highlights">
            <span>Scroll</span>
            <i aria-hidden="true" />
          </a>
        </section>

        <section className="wrap highlights" id="highlights" aria-label="Highlights">
          <div className="bento">
            <div className="tile tile-now" data-reveal data-spotlight style={{ ["--i" as string]: 0 }}>
              <span className="tile-kicker">Currently</span>
              <p className="tile-big">
                Final year of Computer Science and Design at <strong>SUTD</strong>, graduating in 2027.
              </p>
              <p className="tile-small">Previously at FUJIFILM Business Innovation and Aboitiz Data Innovation.</p>
            </div>
            <div className="tile tile-clock" data-reveal data-spotlight style={{ ["--i" as string]: 1 }}>
              <span className="tile-kicker">{person.location} time</span>
              <LocalTime timeZone={person.timeZone} />
            </div>
            <a className="tile tile-cta" href={`mailto:${person.email}`} data-reveal data-spotlight style={{ ["--i" as string]: 2 }}>
              <span className="tile-kicker"><span className="status">Available</span></span>
              <span className="tile-cta-text">{person.availability}</span>
              <span className="tile-arrow" aria-hidden="true">↗</span>
            </a>
            <ul className="stats" data-reveal>
              {stats.map((s, i) => (
                <li key={s.label} className="tile" style={{ ["--i" as string]: i }}>
                  <span className="stat-num" data-count={s.value}>{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
          <Timeline />
        </section>

        <div className="skills-band" aria-label="Skills">
          <Marquee items={allSkills.slice(0, half)} />
          <Marquee items={allSkills.slice(half)} reverse />
        </div>

        <section className="wrap section" id="work" aria-labelledby="work-title">
          <SectionHead index="01" id="work-title" title="Work">
            Two internships so far: one turning documents into data, one turning manual processes into apps.
          </SectionHead>
          <ol className="jobs" data-progress>
            {experience.map((job) => (
              <li className="job" key={job.org} data-reveal>
                <div className="job-when">
                  <b>{job.start} to {job.end}</b>
                  {job.kind}, {job.place}
                </div>
                <div className="job-card" data-spotlight>
                  <h3>{job.role}</h3>
                  <div className="org">{job.org}</div>
                  <ul>
                    {job.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                  <ul className="chips" aria-label="Skills used">
                    {job.skills.map((s) => <li key={s}>{s}</li>)}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="wrap">
            <SectionHead index="02" id="projects-title" title="Projects">
              Hackathon builds, coursework, and things I made because I wanted them to exist.
            </SectionHead>
          </div>
          <div className="hscroll" data-hscroll>
            <div className="hscroll-pin">
              <div className="hscroll-track" data-track>
                {projects.map((p, i) => (
                  <Link
                    key={p.slug}
                    href={`/work/${p.slug}`}
                    className="project"
                    data-tilt
                    data-reveal
                    style={{ ["--i" as string]: i, ["--hue" as string]: (i * 13) % 40 }}
                  >
                    <div className={`shot${p.cover ? "" : " art"}`}>
                      {p.cover ? (
                        <Image src={p.cover} alt="" fill sizes="(max-width: 900px) 100vw, 560px" />
                      ) : (
                        <span className="art-mono" aria-hidden="true">{p.title.charAt(0)}</span>
                      )}
                      <span className="shot-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="body">
                      <div className="top">
                        <span>{p.myRole}</span>
                        <span>{p.year}</span>
                      </div>
                      <h3>{p.title}</h3>
                      <p>{p.summary}</p>
                      <ul className="chips">
                        {p.tags.map((t) => <li key={t}>{t}</li>)}
                      </ul>
                      <span className="project-cta" aria-hidden="true">Read the case study →</span>
                    </div>
                    <span className="glare" aria-hidden="true" />
                  </Link>
                ))}
              </div>
              <div className="hscroll-meter" aria-hidden="true">
                <span className="hscroll-bar" />
              </div>
            </div>
          </div>
        </section>

        <section className="wrap section" id="about" aria-labelledby="about-title">
          <SectionHead index="03" id="about-title" title="About">
            I grew up in Cebu in the Philippines and came to Singapore as an ASEAN Scholar. Along the way I&rsquo;ve
            studied at UC Berkeley, done an exchange at IE University, competed in the CFA Research Challenge, and earned an AI product
            certificate from MIT.
          </SectionHead>
          <div className="columns">
            <div data-reveal className="col" style={{ ["--i" as string]: 0 }}>
              <h3>Education</h3>
              <ul className="list">
                {education.map((e) => (
                  <li key={e.school}>
                    <span className="t">{e.school}</span>
                    <span className="y">{e.when}</span>
                    <span className="s">{e.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal className="col" style={{ ["--i" as string]: 1 }}>
              <h3>Recognition</h3>
              <ul className="list">
                {honors.map((h) => (
                  <li key={h.title}>
                    <span className="t">{h.title}</span>
                    <span className="y">{h.year}</span>
                    <span className="s">{h.by}</span>
                  </li>
                ))}
              </ul>
              <h3 className="sub">Certifications</h3>
              <ul className="list">
                {certifications.map((c) => (
                  <li key={c.title}>
                    <span className="t">{c.title}</span>
                    <span className="y">{c.year}</span>
                    <span className="s">{c.by}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal className="col" style={{ ["--i" as string]: 2 }}>
              <h3>Skills</h3>
              <dl className="skills">
                {skills.map((s) => (
                  <div key={s.group}>
                    <dt>{s.group}</dt>
                    <dd>{s.items.join(", ")}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="sub">Leadership</h3>
              <ul className="list">
                {leadership.map((l) => (
                  <li key={l.role}>
                    <span className="t">{l.role}</span>
                    <span className="y">{l.when}</span>
                    <span className="s">{l.org}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Contact />
    </>
  );
}
