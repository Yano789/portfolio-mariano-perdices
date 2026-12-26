import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/TopBar";
import { Contact } from "@/components/Contact";
import { projects, getProject } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const images = project.cover ? [{ url: project.cover, alt: project.title }] : undefined;
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: { title: project.title, description: project.summary, type: "article", images },
    twitter: { card: images ? "summary_large_image" : "summary", title: project.title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const index = projects.findIndex((p) => p.slug === project.slug);
  const page = index + 2;
  // Two more stories from the section, wrapping round the list.
  const more = [1, 2].map((k) => projects[(index + k) % projects.length]);
  const words = [project.summary, ...project.sections.flatMap((s) => [s.body ?? "", ...(s.list ?? [])])].join(" ").split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));

  return (
    <>
      <TopBar />
      <main id="main" className="wrap case">
        <div className="case-head">
          <Link className="back" href="/#projects">Back to Technology</Link>
          <span className="case-page">Section C · Page C{page}</span>
        </div>
        <p className="kicker">{project.myRole} · {project.year}</p>
        <h1 className="headline">{project.title}</h1>
        <p className="deck">{project.summary}</p>
        <dl className="facts">
          <div><dt>Filed</dt><dd>{project.year}</dd></div>
          <div><dt>Byline</dt><dd>Yano, {project.myRole}</dd></div>
          <div><dt>Reading time</dt><dd>{minutes} min</dd></div>
          <div><dt>Built with</dt><dd>{project.tags.join(", ")}</dd></div>
          {project.link && (
            <div><dt>Source</dt><dd><a href={project.link.href} target="_blank" rel="noreferrer">{project.link.label}</a></dd></div>
          )}
        </dl>

        {project.cover && (
          <figure className="case-cover" data-progress>
            <div className="halftone">
              <Image
                src={project.cover}
                alt={`${project.title} overview slide`}
                width={1600}
                height={900}
                sizes="(max-width: 1200px) 100vw, 1100px"
                priority
                style={{ width: "100%", height: "auto" }}
              />
            </div>
            <figcaption><strong>Fig. 1.</strong> A slide from the {project.title} presentation.</figcaption>
          </figure>
        )}

        <div className="case-body columns-2">
          {project.sections.map((s, i) => (
            <section key={s.heading} data-reveal>
              <h2>{s.heading}</h2>
              {s.body && <p className={i === 0 ? "dropcap small" : undefined}>{s.body}</p>}
              {s.list && <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
            </section>
          ))}
          {!project.team && project.teamNote && (
            <section data-reveal>
              <h2>The team</h2>
              <p>Built with {project.teamNote}.</p>
            </section>
          )}
          {project.team && (
            <section data-reveal>
              <h2>The team</h2>
              <ul className="team">
                {project.team.map((m) => (
                  <li key={m.name}>
                    {m.linkedIn ? <a href={m.linkedIn} target="_blank" rel="noreferrer">{m.name}</a> : m.name}
                    {m.role && m.role !== "Team member" && <span>{m.role}</span>}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {project.images && project.images.length > 0 && (
          <div className="gallery">
            {project.images.map((src, i) => (
              <figure key={src} data-reveal style={{ ["--i" as string]: i % 2 }}>
                <div className="halftone">
                  <Image
                    src={src}
                    alt={`${project.title}, image ${i + 1}`}
                    width={1600}
                    height={900}
                    sizes="(max-width: 640px) 100vw, 560px"
                    style={{ width: "100%", height: "auto" }}
                  />
                </div>
                <figcaption><strong>Fig. {i + 2}.</strong> {project.title}, from the project materials.</figcaption>
              </figure>
            ))}
          </div>
        )}

        <aside className="more-stories" aria-label="More from Technology">
          <h2 className="col-head">More from Technology</h2>
          <div className="more-grid">
            {more.map((p) => (
              <Link key={p.slug} href={`/work/${p.slug}`} className="more-story">
                <span className="kicker">{p.myRole} · {p.year}</span>
                <span className="more-title">{p.title}</span>
                <span className="more-summary">{p.summary}</span>
                <span className="continued">Continued on page C{projects.indexOf(p) + 2} →</span>
              </Link>
            ))}
          </div>
        </aside>
      </main>
      <Contact showIndex={false} />
    </>
  );
}
