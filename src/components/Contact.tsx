import { person } from "@/data/profile";
import { Brand } from "./Brand";
import { SkillIndex } from "./SkillIndex";

export function Contact({ showIndex = true }: { showIndex?: boolean }) {
  return (
    <footer className="contact" id="contact">
      <div className="wrap">
        <div className="advert" data-progress>
          <p className="advert-label">Advertisement</p>
          <div className="advert-box" data-reveal>
            <p className="advert-kicker">Situations wanted</p>
            <h2 className="contact-title">
              Let&rsquo;s work on something <em>together.</em>
            </h2>
            <p className="advert-rule" aria-hidden="true">✦ ✦ ✦</p>
            <p>{person.availability} Email is the quickest way to reach me, or you can book a 30-minute call.</p>
            <div className="actions">
              <a className="btn primary" href={`mailto:${person.email}`}>
                <Brand name="email" />
                Email me <span aria-hidden="true">→</span>
              </a>
              <a className="btn ghost" href={person.calendar} target="_blank" rel="noreferrer"><Brand name="calendar" />Book a call</a>
              <a className="btn ghost" href="/resume">One-page résumé</a>
            </div>
            <p className="advert-small">Apply in confidence. Replies within a day or two.</p>
          </div>
        </div>
        {showIndex && <SkillIndex />}
        <div className="footer">
          <span>Printed and published in {person.location} by {person.name}. © {new Date().getFullYear()}</span>
          <nav aria-label="Profiles">
            {person.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer"><Brand name={l.label} />{l.label}</a>
            ))}
          </nav>
          <a href="/#front" className="to-top">Back to front page ↑</a>
        </div>
        <p className="colophon">
          Set in Playfair Display, Newsreader and IBM Plex Mono · Typeset in <Brand name="nextjs" />Next.js · Delivered by <Brand name="vercel" />Vercel · No photographs were
          harmed in the making of this edition
        </p>
      </div>
    </footer>
  );
}
