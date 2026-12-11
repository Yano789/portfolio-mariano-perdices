import Link from "next/link";
import { EditionToggle } from "@/components/EditionToggle";

const NAV = [
  { href: "/#work", sec: "B", label: "Business" },
  { href: "/#projects", sec: "C", label: "Tech" },
  { href: "/#campus", sec: "D", label: "Campus" },
  { href: "/#opinion", sec: "E", label: "Opinion" },
  { href: "/#sports", sec: "F", label: "Sports" },
  { href: "/#arts", sec: "G", label: "Arts" },
  { href: "/#society", sec: "H", label: "Society" },
  { href: "/#puzzles", sec: "J", label: "Puzzles" },
  { href: "/#contact", sec: "✉", label: "Contact" },
];

export function TopBar({ front = false }: { front?: boolean }) {
  return (
    <header className={`topbar-shell${front ? " front" : ""}`}>
      <div className="wrap topbar">
        <Link className="home" href="/">The Perdices Paper</Link>
        <nav aria-label="Sections">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
              <span className="sec">{n.sec}</span>
              {n.label}
            </Link>
          ))}
        </nav>
        <EditionToggle />
      </div>
    </header>
  );
}
