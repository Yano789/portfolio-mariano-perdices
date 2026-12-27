import Link from "next/link";
import Image from "next/image";
import { TopBar } from "@/components/TopBar";
import { Contact } from "@/components/Contact";
import { Timeline } from "@/components/Timeline";
import { Marquee } from "@/components/Marquee";
import { wire, wireItem } from "@/data/wire";
import { SkillLogo } from "@/components/SkillLogo";
import { Brand } from "@/components/Brand";
import { SectionIcon } from "@/components/SectionIcon";
import { OrgLogo, orgLogo } from "@/components/OrgLogo";
import type { CSSProperties } from "react";
import { LocalTime } from "@/components/LocalTime";
import { NewsDate } from "@/components/NewsDate";
import { Crossword } from "@/components/Crossword";
import { Comic } from "@/components/Comic";
import { PressFigure } from "@/components/PressFigure";
import { FlipFolio } from "@/components/FlipFolio";
import { RouteMap } from "@/components/RouteMap";
import { Flow } from "@/components/Flow";
import { ClipLink } from "@/components/ClipLink";
import { BarChart } from "@/components/BarChart";
import { slots } from "@/data/press";
import {
  person,
  experience,
  leadership,
  education,
  honors,
  certifications,
  skills,
  site,
  performances,
  fixtures,
  campusLife,
  currentCourses,
  languages,
  community,
  essays,
  cfa,
  research,
} from "@/data/profile";
import { projects, teammates } from "@/data/projects";

// Philippines, Singapore, the US (Berkeley) and Spain (IE University), from `education`.
const COUNTRIES_STUDIED = 4;

const stats = [
  { value: projects.length, label: "Projects", icon: "Technology" },
  { value: experience.length, label: "Internships", icon: "Business" },
  { value: COUNTRIES_STUDIED, label: "Countries studied in", icon: "Globe" },
  { value: languages.length, label: "Languages, one fluent", icon: "Languages" },
];

/** The paper's sections, in order. Drives the front-page index and the mobile page turner. */
const sections = [
  { id: "work", letter: "B", name: "Business", hook: "Third place for FUJIFILM\u2019s digital team" },
  { id: "projects", letter: "C", name: "Technology", hook: "Six projects, from a clinic chatbot to cosmetics search" },
  { id: "campus", letter: "D", name: "Campus", hook: "Letters from Berkeley and Madrid, and the road from Cebu" },
  { id: "opinion", letter: "E", name: "Opinion", hook: "A 99.91% score that proves little" },
  { id: "sports", letter: "F", name: "Sports", hook: "80 turned up to volleyball. About 40 stayed" },
  { id: "arts", letter: "G", name: "Arts", hook: "Six shows, from Camp Rock to SpringHeads" },
  { id: "society", letter: "H", name: "Society", hook: "Top of the batch, and 200 buckets of relief goods" },
  { id: "puzzles", letter: "J", name: "Puzzles", hook: "The Yano Crossword: every answer is in this paper" },
  { id: "comics", letter: "I", name: "Comics", hook: "" },
];

/** A newspaper section front: "Section B" label, big title, and a standfirst. */
function SectionFront({ letter, name, id, title, children }: { letter: string; name: string; id: string; title: string; children: React.ReactNode }) {
  return (
    <div className="section-front">
      <div className="section-tab">
        <span>Section {letter}</span>
        <ClipLink page={id.replace(/-title$/, "")} name={name} />
        <span className="section-tab-name">
          <SectionIcon name={name} />
          {name}
        </span>
      </div>
      <h2 id={id}>{title}</h2>
      <p>{children}</p>
    </div>
  );
}

function FeatureCard({ p }: { p: (typeof projects)[number] }) {
  const page = `C${projects.indexOf(p) + 2}`;
  return (
    <Link href={`/work/${p.slug}`} className="feature">
      {p.cover ? (
        <div className="halftone feature-img">
          <Image src={p.cover} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 360px" />
        </div>
      ) : (
        <div className="feature-img feature-plate" aria-hidden="true">
          <span className="plate-kicker">Page {page}</span>
          <span className={`plate-title${p.title.length > 11 ? " plate-long" : ""}`}>{p.title}</span>
          <span className="plate-rule" />
          <span className="plate-sub">{p.tags.slice(0, 3).join(" · ")}</span>
        </div>
      )}
      <p className="kicker">{p.myRole} · {p.year}</p>
      <h3>{p.title}</h3>
      <p>{p.summary}</p>
      {teammates(p.slug) && <p className="credit-line">With {teammates(p.slug)}.</p>}
      <span className="continued">Continued on page {page} →</span>
    </Link>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: person.name,
    alternateName: person.nickname,
    url: site.url,
    jobTitle: "Computer Science and Design student",
    alumniOf: education.map((e) => e.school),
    knowsLanguage: languages,
    sameAs: person.links.map((l) => l.href),
  };

  const [lead, ...features] = projects;
  const [fujifilm, aboitiz] = experience;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TopBar front />

      <main id="main" className="paper">
        {/* ================= Page A: the front page ================= */}
        <div className="page page-front" id="front" data-page="A1" data-name="Front page">
          <nav className="wrap skybox" aria-label="Inside this edition">
            <a href="#campus" className="sky">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/press/berkeley-campanile.jpg" alt="" className="sky-thumb" />
              <span className="sky-text">
                <span className="sky-kicker">Campus · D1</span>
                <span className="sky-head">Five schools in four countries, from Cebu to Madrid</span>
              </span>
            </a>
            <a href="#sports" className="sky">
              <SectionIcon name="Sports" className="sky-icon" />
              <span className="sky-text">
                <span className="sky-kicker">Sports · F1</span>
                <span className="sky-head">Vice president, then back on court</span>
              </span>
            </a>
            <a href="#puzzles" className="sky">
              <SectionIcon name="Puzzles" className="sky-icon" />
              <span className="sky-text">
                <span className="sky-kicker">Puzzles · J1</span>
                <span className="sky-head">Every answer is in this paper</span>
              </span>
            </a>
          </nav>
          <header className="wrap nameplate">
            <div className="ear">
              <span className="ear-title">Singapore time</span>
              <LocalTime timeZone={person.timeZone} />
              <span className="ear-weather">Forecast: 31°C, humid, thunderstorms by four. It&rsquo;s Singapore.</span>
            </div>
            <div className="flag-wrap">
              <p className="flag-motto">All the work that&rsquo;s fit to print</p>
              <p className="flag">The Perdices Paper</p>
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

          <article className="wrap front-page" aria-labelledby="lead-title">
            <p className="kicker">Front page · Profile</p>
            <h1 id="lead-title" className="headline">
              <span className="hl-line">Mariano Perdices</span>{" "}
              <span className="hl-line">builds where data, software <em>and design</em> meet</span>
            </h1>
            <p className="deck">
              He has built a food-security model, a scanner that reads medicine labels and a chatbot for clinics. Two internships and a CFA national final later, he wants a job in data, AI or software.
            </p>
            <div className="byline">
              <span>By <strong>Yano</strong>, staff writer</span>
              <span>Filed from {person.location}</span>
            </div>

            <div className="front-grid">
              <div className="story columns-3">
                <PressFigure slot={slots.headshot} fig="Fig. 1." className="plate lead-photo" />
                <p className="dropcap">
                  Hi, I&rsquo;m <strong>Yano</strong>, a final-year SUTD student in Computer Science and Design and an ASEAN Scholar. Before that, I was top of my batch in Cebu.
                </p>
                <p>
                  I moved to Singapore at 18, took a diploma at PSB and a data internship at Aboitiz, then won an ASEAN Scholarship to SUTD and interned at FUJIFILM. I graduate in 2027 and want a data, AI or software role. {person.availability}
                </p>
                <RouteMap className="front-map" />
                <p className="story-links">
                  <a href={`mailto:${person.email}`}><Brand name="email" />Write to the editor</a>
                  <a href={person.calendar} target="_blank" rel="noreferrer"><Brand name="calendar" />Book a call</a>
                  <a href="/resume">One-page résumé</a>
                  {person.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noreferrer"><Brand name={l.label} />{l.label}</a>
                  ))}
                </p>
              </div>

              <aside className="front-side">
                <PressFigure slot={slots.headshot} fig="Fig. 1." className="plate" />
                <div className="brief">
                  <h2 className="brief-title">In brief</h2>
                  <ul className="stats">
                    {stats.map((s) => (
                      <li key={s.label}>
                        <span className="stat-num">
                          {s.value}
                          <SectionIcon name={s.icon} className="stat-icon" />
                        </span>
                        <span className="stat-label">{s.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
            <nav className="inside" aria-label="Inside today">
              <h2 className="inside-title">Inside today</h2>
              <ol>
                {sections
                  .filter((sec) => sec.hook)
                  .map((sec) => (
                    <li key={sec.id}>
                      <a href={`#${sec.id}`}>
                        <span className="inside-page">
                          <SectionIcon name={sec.name} />
                          {sec.name} · {sec.letter}1
                        </span>
                        <span className="inside-hook">{sec.hook}</span>
                      </a>
                    </li>
                  ))}
              </ol>
            </nav>
          </article>

          <div className="wire" aria-label="Skills">
            <span className="wire-label">Skills wire</span>
            <Marquee items={wire} />
            <span className="wire-hint" aria-hidden="true">Drag me</span>
          </div>
          <p className="turn-hint" aria-hidden="true">Swipe, or use the arrows, to turn the page <span>→</span></p>
        </div>

        {/* ================= Section B: Business ================= */}
        <section className="page wrap section" id="work" aria-labelledby="work-title" data-page="B1" data-name="Business">
          <SectionFront letter="B" name="Business" id="work-title" title="Business">
            Two internships, two years apart. In 2022 he turned Aboitiz’s partner PDFs into a database. In 2025 he built FUJIFILM apps to replace manual work.
          </SectionFront>

          <div className="business fill-cols">
            <article className="job job-lead">
              <OrgLogo name={fujifilm.org} className="org-logo masthead-logo" />
              <p className="kicker">
                {fujifilm.start} to {fujifilm.end} · {fujifilm.place}
              </p>
              <h3>
                Third place for FUJIFILM&rsquo;s digital team
              </h3>
              <p className="job-role">{fujifilm.role}, <em>{fujifilm.org}</em></p>
              <PressFigure slot={slots.innovfest} fig="Fig. 2." />
              <div className="job-body">
                <p className="dropcap small">
                  FUJIFILM Business Innovation&rsquo;s digital transformation team finished third in FBSG Innovfest, the company&rsquo;s innovation competition, in December 2025. Perdices, an intern on the team, built internal apps in Power Apps and automated workflows with Power Automate and SharePoint.
                </p>
                <p className="pull small-pull">
                  &ldquo;Success isn&rsquo;t about trying to be the smartest person in the room or outperforming everyone around
                  you.&rdquo;
                  <span className="pull-credit">Yano, looking back on FUJIFILM, 2026</span>
                </p>
              </div>
              <p className="filed">Filed under: {fujifilm.skills.join(", ")}</p>
            </article>
            <article className="job">
              <OrgLogo name={aboitiz.org} className="org-logo masthead-logo" />
              <p className="kicker">
                {aboitiz.start} to {aboitiz.end} · {aboitiz.place}
              </p>
              <h3>Scattered partner PDFs become a network map</h3>
              <p className="job-role">{aboitiz.role}, <em>{aboitiz.org}</em></p>
              <PressFigure slot={slots.aboitiz} fig="Fig. 3." />
              <div className="job-body">
                <p className="dropcap small">
                  Working for the AI arm of one of the Philippines&rsquo; oldest conglomerates, Perdices wrote Python on Databricks to turn partner PDFs into a database, then mapped it in Gephi.
                </p>
              </div>
              <Flow
                className="vertical"
                title="From partner PDFs to a network map"
                steps={[
                  { label: "Partner PDFs", note: "Unstructured, scattered" },
                  { label: "Python on Databricks", note: "Clean and parse" },
                  { label: "Partner database", note: "One record per partner" },
                  { label: "Network graph", note: "Mapped in Gephi" },
                ]}
              />
              <p className="filed">Filed under: {aboitiz.skills.join(", ")}</p>
            </article>

            <aside className="markets">
              <h3 className="col-head">Markets</h3>
              <OrgLogo name="CFA Institute" className="org-logo markets-logo" />
              <p className="markets-sub">CFA Institute Research Challenge</p>
              <table className="ticker-table">
                <tbody>
                  <tr><th scope="row">Company</th><td>{cfa.company}</td></tr>
                  <tr><th scope="row">Ticker</th><td>{cfa.ticker}</td></tr>
                  <tr><th scope="row">Our call</th><td><span className="call-sell">{cfa.call} ▼</span></td></tr>
                  <tr><th scope="row">Result</th><td>{cfa.result}</td></tr>
                  <tr><th scope="row">Earlier</th><td>{cfa.internal}</td></tr>
                  <tr><th scope="row">Season</th><td>{cfa.when}</td></tr>
                </tbody>
              </table>
              <p className="markets-note">
                Four first-term students spent five months on one contrarian call, a SELL on Sembcorp. It won SUTD&rsquo;s internal round and reached the national finals.
              </p>
              <PressFigure slot={slots.cfa} fig="Fig. 4." />
              <div className="record">
                <h3 className="col-head">The record</h3>
                <ol>
                  <li><span className="rec-when">{aboitiz.start}</span><span className="rec-what">Aboitiz Data Innovation, data solutions intern</span></li>
                  <li><span className="rec-when">May 2023</span><span className="rec-what">MIT xPRO professional certificate, Designing and Building AI Products and Services</span></li>
                  <li><span className="rec-when">{cfa.when.split(" to ")[0]}</span><span className="rec-what">CFA Research Challenge, national finalist</span></li>
                  <li><span className="rec-when">{fujifilm.start}</span><span className="rec-what">FUJIFILM Business Innovation, digital transformation intern</span></li>
                  <li className="rec-next"><span className="rec-when">2027</span><span className="rec-what">Graduates from SUTD. Open to data, AI and software roles</span></li>
                </ol>
              </div>
            </aside>
          </div>
        </section>

        {/* ================= Section C: Technology ================= */}
        <section className="page wrap section" id="projects" aria-labelledby="projects-title" data-page="C1" data-name="Technology">
          <SectionFront letter="C" name="Technology" id="projects-title" title="Technology">
            Competition entries and class projects, all built in teams. Each one gets a full write-up on its own page.
          </SectionFront>

          <div className="proj-block">
          <Link href={`/work/${lead.slug}`} className="feature-lead">
            {lead.cover && (
              <div className="halftone feature-img">
                <Image src={lead.cover} alt="" fill sizes="(max-width: 900px) 100vw, 700px" />
              </div>
            )}
            <div>
              <p className="kicker">{lead.myRole} · {lead.year}</p>
              <h3>{lead.title}</h3>
              <p className="dropcap small">{lead.summary}</p>
              {teammates(lead.slug) && <p className="credit-line">With {teammates(lead.slug)}.</p>}
              <p className="filed">Filed under: {lead.tags.join(", ")}</p>
              <span className="continued">Continued on page C2 →</span>
            </div>
          </Link>

          <Flow
              title="Paytient, from consultation to report"
              steps={[
                { label: "Consultation audio", note: "Hands-free" },
                { label: "Deepgram", note: "Speech to text" },
                { label: "DeepSeek v3", note: "Via OpenRouter" },
                { label: "Medical report", note: "Plus a patient chatbot" },
              ]}
            />
          </div>

          <div className="proj-pair">
            <FeatureCard p={features[0]} />
            <BarChart
              title="Food Security Index model: fit by scope"
              max={1}
              bars={[
                { label: "Economic only", value: 0.712, display: "0.712" },
                { label: "+ Agricultural", value: 0.791, display: "0.791" },
                { label: "+ Health and social", value: 0.843, display: "0.843", highlight: true },
              ]}
              caption="R² on 187 countries over 20 years. The Human Development Index was the strongest single predictor."
              source="World Bank, FAO, Economist Impact"
            />
          </div>

          <div className="features">
            {features.slice(1, -1).map((p) => (
              <FeatureCard key={p.slug} p={p} />
            ))}
          </div>

          <div className="proj-pair">
            <FeatureCard p={features[features.length - 1]} />
            <Flow
              className="vertical"
              title="IM-CONNECTED: reading a medicine label"
              steps={[
                { label: "Label photo" },
                { label: "Six image variants", note: "Light and angle fixes" },
                { label: "Tesseract OCR" },
                { label: "Drug lookup", note: "FDA, NIH, RxNav, OpenFDA, then OpenAI" },
              ]}
            />
          </div>
        </section>

        {/* ================= Section D: Campus ================= */}
        <section className="page wrap section" id="campus" aria-labelledby="campus-title" data-page="D1" data-name="Campus">
          <SectionFront letter="D" name="Campus" id="campus-title" title="Campus">
            Five schools in four countries, and what happened when.
          </SectionFront>
          <PressFigure slot={slots.campus} fig="Fig. 5." className="campus-banner" crop />
          <div className="campus">
            <div className="campus-list">
              <div className="campus-col">
              <h3 className="col-head">Schools attended</h3>
              <ul className="list">
                {education.map((e) => (
                  <li key={e.school} className={orgLogo(e.school) ? "with-logo" : undefined}>
                    <OrgLogo name={e.school} />
                    <span className="t">{e.school}</span>
                    <span className="s">{e.detail}. {e.when}.</span>
                  </li>
                ))}
              </ul>
              <ul className="figures figures-tight" aria-label="School record in figures">
                <li><span className="fig-num">5</span><span className="fig-label">schools</span></li>
                <li><span className="fig-num">4</span><span className="fig-label">countries</span></li>
                <li><span className="fig-num">97</span><span className="fig-label">high-school average</span></li>
                <li><span className="fig-num">1st</span><span className="fig-label">of 38, class of 2022</span></li>
              </ul>
              </div>
              <div className="campus-col">
              <h3 className="col-head">Certificates on file</h3>
              <ul className="list">
                {certifications.map((c) => (
                  <li key={c.title} className={orgLogo(c.by) ? "with-logo" : undefined}>
                    <OrgLogo name={c.by} />
                    <span className="t">{c.title}</span>
                    <span className="s">{c.by}, {c.year}.</span>
                  </li>
                ))}
              </ul>
              <div className="school-plates">
                <PressFigure slot={slots.springdale} fig="Fig. 6." />
                <PressFigure slot={slots.psb} fig="Fig. 7." />
              </div>
              </div>
            </div>
            <div className="campus-chart">
              <Timeline />
            </div>
          </div>

          <div className="dispatches">
            <div className="dispatch-col">
            <article className="dispatch">
              <p className="kicker">Dispatch · Berkeley, California · Summer 2024</p>
              <h3>Reading a city by walking it</h3>
              <PressFigure slot={slots.berkeley} fig="Fig. 8." className="stretch" crop />
              <p>
                Two courses and a lot of walking: field reports on Alcatraz, Oakland&rsquo;s First Baptist Church and the clipped
                &ldquo;broccoli trees&rdquo; of Jefferson Avenue.
              </p>
            </article>
            <aside className="field-notes">
              <h3 className="col-head">Field notes from the Bay Area, 2024</h3>
              <ul>
                <li>
                  <span className="fn-year">1934 to 1963</span>
                  <span className="fn-title">Maximum security</span>
                  <span className="fn-text">Alcatraz, the prison that held Al Capone, now one of the Bay&rsquo;s biggest draws.</span>
                </li>
                <li>
                  <span className="fn-year">1906</span>
                  <span className="fn-title">A safe haven</span>
                  <span className="fn-text">Oakland&rsquo;s First Baptist Church, finished just before the earthquake and still the heart of Uptown.</span>
                </li>
                <li>
                  <span className="fn-year">Today</span>
                  <span className="fn-title">The broccoli trees</span>
                  <span className="fn-text">How the clipped trees on Jefferson Avenue shade the street and get people out walking.</span>
                </li>
              </ul>
              <p className="fn-source">From Field Study of Buildings and Cities, UC Berkeley.</p>
            </aside>
            </div>
            <article className="dispatch">
              <p className="kicker">Dispatch · Madrid · Spring 2026</p>
              <h3>A semester of AI in Madrid</h3>
              <PressFigure slot={slots.madrid} fig="Fig. 9." className="stretch" crop />
              <p>
                Perdices swapped Upper Changi for Madrid from January to May 2026, studying Computer Science and Artificial Intelligence on exchange with IE University. His Spanish is still beginner level.
              </p>
            </article>
            <div className="campus-side">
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
              <PressFigure slot={slots.houseGuardian} fig="Fig. 10." />
            </div>
          </div>
        </section>

        {/* ================= Section E: Opinion ================= */}
        <section className="page wrap section" id="opinion" aria-labelledby="opinion-title" data-page="E1" data-name="Opinion">
          <SectionFront letter="E" name="Opinion" id="opinion-title" title="Opinion &amp; Essays">
            SUTD&rsquo;s Computer Science and Design degree carries humanities modules, and so did a Berkeley summer. Most pieces below name the class they were written for.
          </SectionFront>
          <div className="opinion">
            <article className="editorial">
              <p className="kicker">The editor&rsquo;s view</p>
              <h3>Why an engineer should read history</h3>
              <p className="dropcap small">
                Who gains from a new technology depends on who already holds power. The essays opposite range from a crime-prediction system to the Opium War. The best software Perdices has worked on started with the people who would use it.
              </p>
              <figure className="quad">
                <p className="chart-title">Four kinds of power</p>
                <div className="quad-grid">
                  <span className="quad-axis quad-axis-top">Pure</span>
                  <span className="quad-axis quad-axis-top">Mixed</span>
                  <span className="quad-axis quad-axis-side">By consent</span>
                  <span className="quad-cell">Persuasion</span>
                  <span className="quad-cell">Coercive persuasion</span>
                  <span className="quad-axis quad-axis-side">By force</span>
                  <span className="quad-cell">Coercion</span>
                  <span className="quad-cell">Persuasive coercion</span>
                </div>
                <figcaption>
                  The four kinds of power set out in Perdices&rsquo; essay on <em>Power and Progress</em>, and the question it asks of
                  each: which one does a new technology hand to whom?
                </figcaption>
              </figure>
              <figure className="viva">
                <p className="chart-title">The Ten-Year Series viva</p>
                <div className="viva-grid" role="table" aria-label="Two students with the same score">
                  <span role="columnheader" />
                  <span role="columnheader" className="viva-head">Student A</span>
                  <span role="columnheader" className="viva-head">Student B</span>
                  <span role="rowheader" className="viva-row">Exam score</span>
                  <span role="cell" className="viva-bar"><i /><b>100%</b></span>
                  <span role="cell" className="viva-bar"><i /><b>100%</b></span>
                  <span role="rowheader" className="viva-row">Explains why</span>
                  <span role="cell" className="viva-mark no" aria-label="No">✕</span>
                  <span role="cell" className="viva-mark yes" aria-label="Yes">✓</span>
                  <span role="rowheader" className="viva-row">Answers &ldquo;what if?&rdquo;</span>
                  <span role="cell" className="viva-mark no" aria-label="No">✕</span>
                  <span role="cell" className="viva-mark yes" aria-label="Yes">✓</span>
                </div>
                <figcaption>
                  Two students, the same marks, a different grasp of the work. The thought experiment comes from a group report in Philosophy of Artificial Intelligence and borrows Turing&rsquo;s viva voce (1950). Oracle Cop&rsquo;s 99.91% only fills the first row.
                </figcaption>
              </figure>
              <aside className="cited">
                <h4>Works cited on this page</h4>
                <ul>
                  <li>Turing, A. (1950). Computing Machinery and Intelligence.</li>
                  <li>Searle, J. (1980). Minds, Brains, and Programs.</li>
                  <li>Chalmers, D. (2023). Could a Large Language Model Be Conscious?</li>
                  <li>Birch, J. (2026).</li>
                  <li>Freiman, O. (2022).</li>
                  <li>Katz, Y. (2020). Artificial Whiteness.</li>
                  <li>Acemoglu, D. and Johnson, S. (2023). Power and Progress.</li>
                  <li>Chang, H. (1964). Commissioner Lin and the Opium War.</li>
                  <li>Sei Shōnagon. The Pillow Book, trans. I. Morris (1967).</li>
                  <li>Kuo Pao Kun (2005). The Coffin Is Too Big for the Hole.</li>
                  <li>Durkheim, É. (1893). The Division of Labour in Society.</li>
                </ul>
              </aside>
            </article>
            <div className="op-eds">
              <blockquote className="pull op-pull op-tile">
                &ldquo;Understanding shows in explaining why and answering &lsquo;what if&rsquo; questions, not in scores
                alone.&rdquo;
                <span className="pull-credit">From the Oracle Cop report, Philosophy of AI, 2026</span>
              </blockquote>
              {essays.map((e) => (
                <article className="op-ed" key={e.title}>
                  <p className="kicker">{e.kicker}</p>
                  <h3>{e.title}</h3>
                  <p className="op-source">{e.source}</p>
                  {"cover" in e && e.cover ? <PressFigure slot={slots.veil} className="op-cover" /> : null}
                  <p>{e.standfirst}</p>
                  {"excerpt" in e && e.excerpt ? <blockquote className="op-excerpt">&ldquo;{e.excerpt}&rdquo;</blockquote> : null}
                  {"byline" in e && e.byline ? (
                    <p className="op-module">
                      <span>By</span> {e.byline}.
                    </p>
                  ) : (
                    <p className="op-module">
                      <span>Written for</span> {e.module}. <em>Cites {e.cites}.</em>
                      {"coauthors" in e && e.coauthors ? <> Group report with {e.coauthors}.</> : null}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= Section F: Sports ================= */}
        <section className="page wrap section" id="sports" aria-labelledby="sports-title" data-page="F1" data-name="Sports">
          <SectionFront letter="F" name="Sports" id="sports-title" title="Sports">
            SUTD volleyball and golf, and two Singapore University Games.
          </SectionFront>
          <div className="sports">
            <article className="match">
              <p className="kicker">Volleyball · 2024 to 2025</p>
              <h3>Eighty turn up, and about forty stay</h3>
              <p>
                As vice president of the SUTD Volleyball Club, Perdices ran the club&rsquo;s recreational sessions on Tuesdays, Fridays and Sundays, all year round. The intro sessions drew 80 people. About 40 kept coming. He represented SUTD at the 2024 Singapore University Games and staffed the club&rsquo;s booth for the Fifth Row Showcase and Open House. In 2025 he went back to the Games as a player.
              </p>
              <ul className="figures figures-tight rec-figures" aria-label="Recreational sessions in figures">
                <li><span className="fig-num">3</span><span className="fig-label">sessions a week: Tuesday, Friday, Sunday</span></li>
                <li><span className="fig-num">80</span><span className="fig-label">drawn to intro sessions</span></li>
                <li><span className="fig-num">40</span><span className="fig-label">or so kept coming after that</span></li>
              </ul>
            </article>
            <PressFigure slot={slots.spike} fig="Fig. 11." className="tile team-tile" />
            <PressFigure slot={slots.team} fig="Fig. 12." className="tile team-tile" />
            <article className="match">
              <p className="kicker">Golf · 2025 to now</p>
              <h3>Golf secretary keeps his handicap quiet</h3>
              <p>
                Perdices has been Secretary of SUTD&rsquo;s Golf Interest Group since 2025. He helped manage the club&rsquo;s virtual golf simulator and guided members on their swing and form on the range. He also played in the SIT Golf Tournament. His handicap is not for publication.
              </p>
            </article>
            <PressFigure slot={slots.golf} fig="Fig. 13." className="tile golf-tile" />
            <PressFigure slot={slots.putt} fig="Fig. 14." className="tile golf-tile" />
            <div className="scoreboard">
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

        {/* ================= Section G: Arts ================= */}
        <section className="page wrap section" id="arts" aria-labelledby="arts-title" data-page="G1" data-name="Arts">
          <SectionFront letter="G" name="Arts" id="arts-title" title="Arts &amp; Entertainment">
            Six shows with the SUTD Bands Club between 2023 and 2025.
          </SectionFront>
          <div className="arts fill-cols">
            <article className="review">
              <p className="kicker">Live music · 2023 to 2025</p>
              <h3>From Camp Rock to SpringHeads</h3>
              <PressFigure slot={slots.stage} fig="Fig. 15." />
              <p>
                Perdices played six shows with the Bands Club, from Camp Rock in his first year to SpringHeads 2025.
              </p>
              <p className="review-verdict">Would book again.</p>
              <div className="ticket" aria-hidden="true">
                <span className="ticket-head">SUTD Bands Club</span>
                <span className="ticket-main">Admit one</span>
                <span className="ticket-sub">Camp Rock 2023 to SpringHeads 2025</span>
                <span className="ticket-no">No. 0006</span>
              </div>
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
              <PressFigure slot={slots.band} fig="Fig. 16." />
            </div>
          </div>
        </section>

        {/* ================= Section H: Society ================= */}
        <section className="page wrap section" id="society" aria-labelledby="society-title" data-page="H1" data-name="Society">
          <SectionFront letter="H" name="Society" id="society-title" title="Honours &amp; Community">
            Awards and recognition, and the community work behind them.
          </SectionFront>
          <div className="honours-wrap fill-cols">
            <div>
              <h3 className="col-head">Honours list</h3>
              <ul className="honours">
                {honors.map((h) => (
                  <li key={h.title}>
                    <span className="honour-year">{h.year}</span>
                    <span className="honour-title">{h.title}</span>
                    <span className="honour-by">
                      {h.by}
                      {"team" in h && h.team && teammates(h.team) ? <span className="honour-team"> With {teammates(h.team)}.</span> : null}
                      {"with" in h && h.with ? <span className="honour-team"> With {h.with}.</span> : null}
                    </span>
                    <OrgLogo name={h.by} className="org-logo honour-logo" />
                  </li>
                ))}
              </ul>
            </div>
            <div className="honours-side">
              <PressFigure slot={slots.recognition} fig="Fig. 17." className="honours-photo" />
              <BarChart
                title="Honours by year"
                bars={[...new Set(honors.map((h) => String(h.year)))]
                  .sort()
                  .map((y) => ({ label: y, value: honors.filter((h) => String(h.year) === y).length }))}
                caption="Counted from the honours list opposite."
              />
              <p className="research-note">
                <strong>On the research.</strong> The Best Research Presenter award was for &ldquo;{research.title}.&rdquo; Perdices and Ethan Ong asked whether more screen time means taking longer to fall asleep.
              </p>
            </div>
          </div>

          <div className="community">
            <h3 className="col-head">In the community</h3>
            <ul className="figures" aria-label="Community work in figures">
              <li><span className="fig-num">200</span><span className="fig-label">buckets of relief goods to typhoon-hit towns</span></li>
              <li><span className="fig-num">500</span><span className="fig-label">reached by SUGBU charity events</span></li>
              <li><span className="fig-num">1,000</span><span className="fig-label">joined school events during COVID</span></li>
              <li><span className="fig-num">5</span><span className="fig-label">years with SUGBU Young Leaders, Cebu</span></li>
            </ul>
            <div className="community-grid fill-cols">
              {community.map((c) => (
                <article key={c.title} className="community-item">
                  <p className="kicker">{c.when}</p>
                  <h4>{c.title}</h4>
                  <p>{c.detail}</p>
                </article>
              ))}
              <PressFigure slot={slots.outreach} fig="Fig. 18." />
            </div>
          </div>
        </section>

        {/* ================= Section I: Comics ================= */}
        <section className="page wrap section" id="comics" aria-labelledby="comics-title" data-page="I1" data-name="Comics">
          <SectionFront letter="I" name="Comics" id="comics-title" title="The Funny Pages">
            Six hours to automate a five-minute job. A strip.
          </SectionFront>
          <Comic />
          <aside className="corrections">
            <h3>Corrections &amp; clarifications</h3>
            <p>
              The Paper&rsquo;s photographs are back from the darkroom. Campus photographs appear courtesy of the schools pictured, apart from the public-domain IE Tower.
            </p>
            <p>
              The Sports pages gave Perdices&rsquo; golf handicap as &ldquo;not for publication.&rdquo; The Paper has checked. It is still not for publication.
            </p>
            <p>
              An earlier edition described Perdices as fluent in three languages. He is fluent in English; his Spanish and Cebuano are beginner level. His Python is unaffected.
            </p>
          </aside>
        </section>

        {/* ================= Section J: Puzzles ================= */}
        <section className="page wrap section" id="puzzles" aria-labelledby="puzzles-title" data-page="J1" data-name="Puzzles">
          <SectionFront letter="J" name="Puzzles" id="puzzles-title" title="The Yano Crossword">
            Every answer appears somewhere in this edition. Tap a square, type, and press Check when you finish.
          </SectionFront>
          <Crossword />
        </section>

        <div className="page page-back" id="back" data-page="L1" data-name="Contact">
          <Contact />
        </div>
      </main>
      <FlipFolio />
    </>
  );
}
