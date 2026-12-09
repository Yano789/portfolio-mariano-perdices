import Link from "next/link";

export function TopBar({ front = false }: { front?: boolean }) {
  return (
    <header className={`topbar-shell${front ? " front" : ""}`}>
      <div className="wrap topbar">
        <Link className="home" href="/">The Yano Chronicle</Link>
        <nav aria-label="Sections">
          <Link href="/#work"><span className="sec">B</span>Work</Link>
          <Link href="/#projects"><span className="sec">C</span>Features</Link>
          <Link href="/#pictures"><span className="sec">D</span>Pictures</Link>
          <Link href="/#about"><span className="sec">E</span>Notices</Link>
          <Link href="/#contact"><span className="sec">✉</span>Contact</Link>
        </nav>
      </div>
    </header>
  );
}
