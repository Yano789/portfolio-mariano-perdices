import Link from "next/link";
import Image from "next/image";
import { TopBar } from "@/components/TopBar";
import { Contact } from "@/components/Contact";
import { Timeline } from "@/components/Timeline";
import { Marquee } from "@/components/Marquee";
import { LocalTime } from "@/components/LocalTime";
import { NewsDate } from "@/components/NewsDate";
import { Typed } from "@/components/Typed";
import { PressFigure } from "@/components/PressFigure";
import { press } from "@/data/press";
import { person, experience, leadership, education, honors, certifications, skills, site, performances, fixtures, campusLife, currentCourses } from "@/data/profile";
import { projects } from "@/data/projects";

// Philippines, Singapore, the US (Berkeley) and Spain (IE University), from `education`.
const COUNTRIES_STUDIED = 4;

const stats = [
  { value: projects.length, label: "Projects shipped" },
  { value: experience.length, label: "Internships" },
  { value: honors.length + certifications.length, label: "Awards and certificates" },
  { value: COUNTRIES_STUDIED, label: "Countries studied in" },
];

/** A newspaper section front: "Section B" label, big title, and a standfirst. */
function SectionFront({ letter, name, id, title, children }: { letter: string; name: string; id: string; title: string; children: React.ReactNode }) {
  return (
    <div className="section-front" data-reveal>
      <div className="section-tab">
        <span>Section {letter}</span>
        <span>{name}</span>
      </div>
      <h2 id={id}>
        <span className="mask"><span>{title}</span></span>
      </h2>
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
  const [lead, ...features] = projects;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TopBar front />

      {/* ---------- Nameplate ---------- */}
      <header className="wrap nameplate">
        <div className="ear">
          <span className="ear-title">Singapore time</span>
          <LocalTime timeZone={person.timeZone} />
        </div>
        <div className="flag-wrap">
          <p className="flag-motto">All the work that&rsquo;s fit to print</p>
          <p className="flag">The Yano Chronicle</p>
        </div>
        <a className="ear ear-right" href={`mailto:${person.email}`}>
          <span className="ear-title">Now hiring?</span>
          <span className="ear-body">{person.availability}</span>
        </a>
      </header>
      <div className="wrap">
        <div className="dateline">
          <span>Vol. {new Date().getFullYear()}</span>
          <NewsDate timeZone={person.timeZone} />
          <span>{person.location} edition</span>
          <span>Price: one email</span>
        </div>
      </div>

      <main id="main">
        {/* ---------- Front page lead story ---------- */}
        <article className="wrap front-page" aria-labelledby="lead-title">
          <p className="kicker">Front page · Profile</p>
          <h1 id="lead-title" className="headline">
            <span className="hl-line">Mariano Perdices</span>{" "}
            <span className="hl-line">builds where data, software <em>and design</em> meet</span>
          </h1>
          <p className="deck">
            The {person.headline} studies Computer Science and Design at SUTD, ships AI apps and machine learning models, and is open to
            roles in {person.location}.
          </p>
          <div className="byline">
            <span>By <strong>Yano</strong>, staff writer</span>
            <Typed prefix="Latest wire: I build" words={["machine learning models.", "AI apps.", "tools that automate busywork.", "things people enjoy using."]} />
          </div>

          <div className="front-grid">
            <div className="story columns-3">
              <p className="dropcap">
                Hi, I&rsquo;m <strong>Yano</strong>. {person.intro}
              </p>
              <p>
                I grew up in Cebu in the Philippines and came to Singapore as an ASEAN Scholar. Along the way I&rsquo;ve studied at UC
                Berkeley, done an exchange at IE University, competed in the CFA Research Challenge, and earned an AI product certificate
                from MIT.
              </p>
              <p>
                Most recently I was a Digital Transformation intern at FUJIFILM Business Innovation, building internal apps and
                automating workflows, after an internship at Aboitiz Data Innovation turning PDFs into a partner database.
              </p>
              <p className="pull">&ldquo;Tools that take repetitive work off people&rsquo;s plates.&rdquo;</p>
              <p>
                I&rsquo;m in the final stretch of my degree and graduate in 2027. {person.availability} Email is the quickest way to
                reach me, or book a 30-minute call.
              </p>
              <p className="story-links">
                <a href={`mailto:${person.email}`}>Write to the editor</a>
                <a href={person.calendar} target="_blank" rel="noreferrer">Book a call</a>
                {person.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
                ))}
              </p>
            </div>

            <aside className="front-side">
              <figure className="plate">
                <div className="halftone">
                  <Image className="avatar" src={press.headshot.src} alt={press.headshot.alt} width={press.headshot.w} height={press.headshot.h} sizes="(max-width: 900px) 100vw, 20rem" priority />
                </div>
                <figcaption>
                  <strong>Fig. 1.</strong> Mariano &ldquo;Yano&rdquo; Perdices, photographed in October 2022.
                </figcaption>
              </figure>
              <div className="brief" data-reveal>
                <h2 className="brief-title">In brief</h2>
                <ul className="stats">
                  {stats.map((s, i) => (
                    <li key={s.label} style={{ ["--i" as string]: i }}>
                      <span className="stat-num" data-count={s.value}>{s.value}</span>
                      <span className="stat-label">{s.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </article>

        {/* ---------- Chronology ---------- */}
        <section className="wrap chronology" id="highlights" aria-label="Timeline">
          <Timeline />
        </section>

        <div className="wire" aria-label="Skills">
          <span className="wire-label">Skills wire</span>
          <Marquee items={allSkills} />
        </div>

        {/* ---------- Section B: Work ---------- */}
        <section className="wrap section" id="work" aria-labelledby="work-title">
          <SectionFront letter="B" name="Work" id="work-title" title="The Work Report">
            Two internships so far: one turning documents into data, one turning manual processes into apps.
          </SectionFront>
          <div className="jobs">
            {experience.map((job, i) => (
              <article className="job" key={job.org} data-reveal style={{ ["--i" as string]: i }}>
                <p className="kicker">
                  {job.start} to {job.end} · {job.place}
                </p>
                <h3>
                  {job.role}, <em>{job.org}</em>
                </h3>
                <div className="job-body">
                  {job.points.map((p, k) => (
                    <p key={p} className={k === 0 ? "dropcap small" : undefined}>{p}</p>
                  ))}
                </div>
                <p className="filed">Filed under: {job.skills.join(", ")}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Section C: Projects ---------- */}
        <section className="wrap section" id="projects" aria-labelledby="projects-title">
          <SectionFront letter="C" name="Features" id="projects-title" title="Features">
            Hackathon builds, coursework and personal projects.
          </SectionFront>

          <Link href={`/work/${lead.slug}`} className="feature-lead" data-reveal>
            {lead.cover && (
              <div className="halftone feature-img">
                <Image src={lead.cover} alt="" fill sizes="(max-width: 900px) 100vw, 700px" />
              </div>
            )}
            <div>
              <p className="kicker">{lead.myRole} · {lead.year}</p>
              <h3>{lead.title}</h3>
              <p className="dropcap small">{lead.summary}</p>
              <p className="filed">Filed under: {lead.tags.join(", ")}</p>
              <span className="continued">Continued on page C2 →</span>
            </div>
          </Link>

          <div className="features">
            {features.map((p, i) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="feature" data-reveal style={{ ["--i" as string]: i % 3 }}>
                {p.cover ? (
                  <div className="halftone feature-img">
                    <Image src={p.cover} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 360px" />
                  </div>
                ) : null}
                <p className="kicker">{p.myRole} · {p.year}</p>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <span className="continued">Continued on page C{i + 3} →</span>
              </Link>
            ))}
            {features.length % 3 !== 0 && (
              <a className="feature editors-note" href="https://github.com/Yano789" target="_blank" rel="noreferrer" data-reveal>
                <p className="kicker">Editor&rsquo;s note</p>
                <h3>More in the archive</h3>
                <p>Coursework, labs and smaller experiments live on GitHub.</p>
                <span className="continued">Visit the archive →</span>
              </a>
            )}
          </div>
        </section>

        {/* ---------- Section D: Pictures ---------- */}
        <section className="wrap section" id="pictures" aria-labelledby="pictures-title">
          <SectionFront letter="D" name="Pictures" id="pictures-title" title="In Pictures">
            On stage, on court and abroad, from the photo desk.
          </SectionFront>
          <div className="pictorial">
            <PressFigure photo={press.stage} fig="Fig. 2." className="crop-tall low" />
            <PressFigure photo={press.team} fig="Fig. 3." className="crop-wide" />
            <PressFigure photo={press.campRock} fig="Fig. 4." className="crop-wide" />
            <PressFigure photo={press.serve} fig="Fig. 5." className="crop-wide" />
            <PressFigure photo={press.berkeley} fig="Fig. 6." className="crop-wide low" />
            <PressFigure photo={press.golf} fig="Fig. 7." className="crop-tall golf-photo" />
            <PressFigure photo={press.paref} fig="Fig. 8." className="crop-tall" />
            <PressFigure photo={press.guitar} fig="Fig. 9." className="crop-tall" />
          </div>
        </section>

        {/* ---------- Section E: Notices (about) ---------- */}
        <section className="wrap section" id="about" aria-labelledby="about-title">
          <SectionFront letter="E" name="Notices" id="about-title" title="Notices & Classifieds">
            Schooling, honours, skills and the clubs that kept me busy, in small print.
          </SectionFront>
          <div className="classifieds">
            <div className="ad" data-reveal style={{ ["--i" as string]: 0 }}>
              <h3>Education</h3>
              <ul className="list">
                {education.map((e) => (
                  <li key={e.school}>
                    <span className="t">{e.school}</span>
                    <span className="s">{e.detail}. {e.when}.</span>
                  </li>
                ))}
              </ul>
              <h3 className="sub">This term</h3>
              <p className="s-note">{currentCourses.join(" · ")}. Final year, capstone in progress.</p>
            </div>
            <div className="ad" data-reveal style={{ ["--i" as string]: 1 }}>
              <h3>Honours</h3>
              <ul className="list">
                {honors.map((h) => (
                  <li key={h.title}>
                    <span className="t">{h.title}</span>
                    <span className="s">{h.by}, {h.year}.</span>
                  </li>
                ))}
              </ul>
              <h3 className="sub">Certified</h3>
              <ul className="list">
                {certifications.map((c) => (
                  <li key={c.title}>
                    <span className="t">{c.title}</span>
                    <span className="s">{c.by}, {c.year}.</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ad ad-boxed" data-reveal style={{ ["--i" as string]: 2 }}>
              <h3>Skills for hire</h3>
              <dl className="skills">
                {skills.map((s) => (
                  <div key={s.group}>
                    <dt>{s.group}</dt>
                    <dd>{s.items.join(", ")}.</dd>
                  </div>
                ))}
              </dl>
              <p className="ad-foot">Enquiries: <a href={`mailto:${person.email}`}>email</a></p>
            </div>
            <div className="ad" data-reveal style={{ ["--i" as string]: 3 }}>
              <h3>Clubs & Societies</h3>
              <ul className="list">
                {leadership.map((l) => (
                  <li key={l.role}>
                    <span className="t">{l.role}</span>
                    <span className="s">{l.org}, {l.when}.</span>
                  </li>
                ))}
              </ul>
              <h3 className="sub">Around campus</h3>
              <ul className="list">
                {campusLife.filter((c) => c.title !== "Orientation Group Leader" && c.title !== "Senior House Guardian").map((c) => (
                  <li key={c.title}>
                    <span className="t">{c.title}</span>
                    <span className="s">{c.when}.</span>
                  </li>
                ))}
                {fixtures.slice(0, 2).map((f) => (
                  <li key={f.event}>
                    <span className="t">{f.event}</span>
                    <span className="s">{f.team}: {f.role}. {f.when}.</span>
                  </li>
                ))}
              </ul>
              <h3 className="sub">On stage</h3>
              <p className="s-note">Six shows with the SUTD Bands Club: {performances.map((p) => p.show).join(", ")}.</p>
            </div>
          </div>
        </section>
      </main>
      <Contact />
    </>
  );
}
