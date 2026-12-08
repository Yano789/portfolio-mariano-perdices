import { person } from "@/data/profile";
import { Marquee } from "@/components/Marquee";

export function Contact() {
  return (
    <footer className="contact" id="contact" data-spotlight>
      <div className="contact-glow" aria-hidden="true" />
      <Marquee className="contact-marquee" items={["Let’s build something", "Open to work", "Singapore and remote"]} />
      <div className="wrap" data-progress>
        <h2 className="contact-title">
          Let&rsquo;s work on something <em>together.</em>
        </h2>
        <div data-reveal className="reveal">
          <p>{person.availability} Email is the quickest way to reach me, or you can book a 30-minute call.</p>
          <div className="actions">
            <a className="btn primary magnetic" href={`mailto:${person.email}`}>
              Email me <span aria-hidden="true">→</span>
            </a>
            <a className="btn ghost" href={person.calendar} target="_blank" rel="noreferrer">Book a call</a>
          </div>
        </div>
        <div className="footer">
          <span>© {new Date().getFullYear()} {person.name}</span>
          <nav aria-label="Profiles">
            {person.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>
            ))}
          </nav>
          <a href="#main" className="to-top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
