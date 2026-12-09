import Link from "next/link";
import Image from "next/image";
import { TopBar } from "@/components/TopBar";
import { Contact } from "@/components/Contact";
import { Timeline } from "@/components/Timeline";
import { Marquee } from "@/components/Marquee";
import { LocalTime } from "@/components/LocalTime";
import { NewsDate } from "@/components/NewsDate";
import { Typed } from "@/components/Typed";
import { Crossword } from "@/components/Crossword";
import { Comic } from "@/components/Comic";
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

        <div className="wire" aria-label="Skills">
          <span className="wire-label">Skills wire</span>
          <Marquee items={allSkills} />
        </div>

        {/* ---------- Section B: Business (work) ---------- */}
        <section className="wrap section" id="work" aria-labelledby="work-title">
          <SectionFront letter="B" name="Business" id="work-title" title="Business">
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

        {/* ---------- Section C: Technology (projects) ---------- */}
        <section className="wrap section" id="projects" aria-labelledby="projects-title">
          <SectionFront letter="C" name="Technology" id="projects-title" title="Technology">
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

        {/* ---------- Section D: Campus (education + timeline) ---------- */}
        <section className="wrap section" id="campus" aria-labelledby="campus-title">
          <SectionFront letter="D" name="Campus" id="campus-title" title="Campus">
            Five schools in four countries, and what happened when.
          </SectionFront>
          <div className="campus">
            <div className="campus-list" data-reveal>
              <h3 className="col-head">Schools attended</h3>
              <ul className="list">
                {education.map((e) => (
                  <li key={e.school}>
                    <span className="t">{e.school}</span>
                    <span className="s">{e.detail}. {e.when}.</span>
                  </li>
                ))}
              </ul>
              <h3 className="col-head sub">Certificates on file</h3>
              <ul className="list">
                {certifications.map((c) => (
                  <li key={c.title}>
                    <span className="t">{c.title}</span>
                    <span className="s">{c.by}, {c.year}.</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="campus-chart">
              <Timeline />
            </div>
            <div className="campus-extra">
              <div>
                <h3 className="col-head">Around campus</h3>
                <ul className="list">
                  {campusLife.map((c) => (
                    <li key={c.title}>
                      <span className="t">{c.title}</span>
                      <span className="s">{c.detail} {c.when}.</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
              <PressFigure photo={press.berkeley} fig="Fig. 2." className="crop-tall campus-photo" />
              <aside className="timetable">
                <h3 className="col-head">On the timetable</h3>
                <p className="timetable-term">September term, 2026</p>
                <ol>
                  {currentCourses.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ol>
                <p className="timetable-note">Final year. Capstone in progress.</p>
              </aside>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Section E: Sports ---------- */}
        <section className="wrap section" id="sports" aria-labelledby="sports-title">
          <SectionFront letter="E" name="Sports" id="sports-title" title="Sports">
            Off the keyboard: volleyball, golf, and a few seasons in student leadership.
          </SectionFront>
          <div className="sports-photos">
            <PressFigure photo={press.team} fig="Fig. 3." className="crop-wide" />
            <PressFigure photo={press.golf} fig="Fig. 4." className="crop-tall golf-photo" />
            <PressFigure photo={press.serve} fig="Fig. 5." className="crop-wide" />
          </div>
          <div className="sports">
            <article className="match" data-reveal>
              <p className="kicker">Volleyball · 2024 to 2025</p>
              <h3>Perdices named Vice President of SUTD Volleyball Club</h3>
              <p>Served a season as Vice President of the SUTD Volleyball Club, helping run the club alongside a full course load. Represented SUTD at the Singapore University Games in 2024 and was back on court for the 2025 edition.</p>
            </article>
            <article className="match" data-reveal style={{ ["--i" as string]: 1 }}>
              <p className="kicker">Golf · 2025 to now</p>
              <h3>Keeping score: Secretary of the Golf Interest Group</h3>
              <p>Secretary of SUTD&rsquo;s Golf Interest Group since 2025, handling the club&rsquo;s paperwork between rounds.</p>
            </article>
            <div className="scoreboard" data-reveal style={{ ["--i" as string]: 2 }}>
              <h3 className="col-head">Leadership standings</h3>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Position</th>
                    <th scope="col">Team</th>
                    <th scope="col">Season</th>
                  </tr>
                </thead>
                <tbody>
                  {leadership.map((l) => (
                    <tr key={l.role}>
                      <td>{l.role}</td>
                      <td>{l.org}</td>
                      <td>{l.when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="scoreboard fixtures">
              <h3 className="col-head">Fixtures and appearances</h3>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Event</th>
                    <th scope="col">Team</th>
                    <th scope="col">Role</th>
                    <th scope="col">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {fixtures.map((f) => (
                    <tr key={f.event}>
                      <td>{f.event}</td>
                      <td>{f.team}</td>
                      <td>{f.role}</td>
                      <td>{f.when}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ---------- Section F: Arts ---------- */}
        <section className="wrap section" id="arts" aria-labelledby="arts-title">
          <SectionFront letter="F" name="Arts" id="arts-title" title="Arts &amp; Entertainment">
            Reviews, listings, and the occasional encore.
          </SectionFront>
          <div className="arts">
            <article className="review">
              <p className="kicker">Live music · 2023 to 2025</p>
              <h3>On stage with the SUTD Bands Club</h3>
              <PressFigure photo={press.stage} fig="Fig. 6." className="crop-tall low" />
              <p>Between problem sets, Perdices played six shows with the SUTD Bands Club, from Camp Rock in September 2023 to SpringHeads 2025. Along the way came SpookyDookie, Night Fiesta, and the 2024 Freshmen Welcome Dinner.</p>
              <p className="review-verdict">Verdict: would book again.</p>
            </article>
            <div className="listings">
              <h3 className="col-head">What was on</h3>
              <ul>
                {performances.map((p) => (
                  <li key={p.show}>
                    <span className="show">{p.show}</span>
                    <span className="dots" aria-hidden="true" />
                    <span className="when">{p.when}</span>
                  </li>
                ))}
              </ul>
              <p className="listings-foot">All performances with the SUTD Bands Club.</p>
              <PressFigure photo={press.campRock} fig="Fig. 7." className="crop-wide" />
            </div>
          </div>
        </section>

        {/* ---------- Section G: Society (honours) ---------- */}
        <section className="wrap section" id="society" aria-labelledby="society-title">
          <SectionFront letter="G" name="Society" id="society-title" title="Honours List">
            Awards and recognition, announced with the usual ceremony.
          </SectionFront>
          <div className="honours-wrap">
          <ul className="honours">
            {honors.map((h, i) => (
              <li key={h.title} data-reveal style={{ ["--i" as string]: i }}>
                <span className="honour-year">{h.year}</span>
                <span className="honour-title">{h.title}</span>
                <span className="honour-by">{h.by}</span>
              </li>
            ))}
          </ul>
          <PressFigure photo={press.paref} fig="Fig. 8." className="crop-tall honours-photo" />
          </div>
        </section>

        {/* ---------- Section H: Comics ---------- */}
        <section className="wrap section" id="comics" aria-labelledby="comics-title">
          <SectionFront letter="H" name="Comics" id="comics-title" title="The Funny Pages">
            A strip about every developer&rsquo;s favourite way to spend an afternoon.
          </SectionFront>
          <div data-reveal>
            <Comic />
          </div>
        </section>

        {/* ---------- Section I: Puzzles ---------- */}
        <section className="wrap section" id="puzzles" aria-labelledby="puzzles-title">
          <SectionFront letter="I" name="Puzzles" id="puzzles-title" title="The Yano Crossword">
            Every answer is somewhere on this page. Click a square, type, and press Check when you&rsquo;re done.
          </SectionFront>
          <Crossword />
        </section>

        {/* ---------- Classifieds ---------- */}
        <section className="wrap section" id="about" aria-labelledby="about-title">
          <SectionFront letter="J" name="Classifieds" id="about-title" title="Classifieds">
            Skills available for hire. Enquire within.
          </SectionFront>
          <div className="classifieds classifieds-skills">
            {skills.map((s, i) => (
              <div className="ad ad-boxed" key={s.group} data-reveal style={{ ["--i" as string]: i }}>
                <h3>{s.group}</h3>
                <p className="ad-body">{s.items.join(" · ")}</p>
                <p className="ad-foot">Enquiries: <a href={`mailto:${person.email}`}>email</a></p>
              </div>
            ))}
            <div className="ad ad-wanted">
              <PressFigure photo={press.guitar} className="crop-tall" />
              <div>
                <h3>Wanted</h3>
                <p className="ad-body">One red electric guitar, as pictured. Will practise responsibly. Neighbours have been warned.</p>
                <p className="ad-foot">Box 2026. Serious offers only.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Contact />
    </>
  );
}
