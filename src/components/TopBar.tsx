import Link from "next/link";

export function TopBar() {
  return (
    <header className="topbar-shell">
      <div className="wrap topbar">
        <Link className="home" href="/">
          <span className="home-mark" aria-hidden="true">Y</span>
          <span>yano<span className="home-caret" aria-hidden="true">_</span></span>
        </Link>
        <nav aria-label="Sections">
          <Link href="/#work">Work</Link>
          <Link href="/#projects">Projects</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
