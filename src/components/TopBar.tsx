import Link from "next/link";

export function TopBar({ front = false }: { front?: boolean }) {
  return (
    <header className={`topbar-shell${front ? " front" : ""}`}>
      <div className="wrap topbar">
        <Link className="home" href="/">The Yano Chronicle</Link>
        <nav aria-label="Sections">
          <Link href="/#work"><span className="sec">B</span>Business</Link>
          <Link href="/#projects"><span className="sec">C</span>Tech</Link>
          <Link href="/#campus"><span className="sec">D</span>Campus</Link>
          <Link href="/#sports"><span className="sec">E</span>Sports</Link>
          <Link href="/#arts"><span className="sec">F</span>Arts</Link>
          <Link href="/#comics"><span className="sec">H</span>Comics</Link>
          <Link href="/#puzzles"><span className="sec">I</span>Puzzles</Link>
          <Link href="/#contact"><span className="sec">✉</span>Contact</Link>
        </nav>
      </div>
    </header>
  );
}
