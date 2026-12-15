/* eslint-disable @next/next/no-img-element */

// Official logos, from Wikimedia Commons, English Wikipedia, the organisations' own sites
// and logotyp.us, kept in public/logos.
// Matched by a piece of the organisation's name as written in the data files.
const logos: { match: RegExp; file: string; alt: string }[] = [
  { match: /Berkeley/i, file: "berkeley.svg", alt: "UC Berkeley" },
  { match: /\bDell\b/i, file: "dell.svg", alt: "Dell Technologies" },
  { match: /\bMIT\b/, file: "mit.svg", alt: "MIT" },
  { match: /FUJIFILM/i, file: "fujifilm.svg", alt: "FUJIFILM" },
  { match: /Singapore University of Technology and Design|^SUTD$/i, file: "sutd.png", alt: "SUTD" },
  { match: /CFA Institute/i, file: "cfa.svg", alt: "CFA Institute" },
  { match: /Singtel/i, file: "singtel.svg", alt: "Singtel" },
  { match: /IE University/i, file: "ie.svg", alt: "IE University" },
  { match: /Aboitiz/i, file: "aboitiz.png", alt: "Aboitiz" },
  { match: /PSB Academy/i, file: "psb.svg", alt: "PSB Academy" },
  { match: /PAREF Springdale/i, file: "paref-springdale.png", alt: "PAREF Springdale School" },
];

export function orgLogo(name: string) {
  return logos.find((l) => l.match.test(name));
}

/** An organisation's logo, printed in ink like a newspaper reproduces it; colour returns on hover. */
export function OrgLogo({ name, className = "org-logo" }: { name: string; className?: string }) {
  const logo = orgLogo(name);
  if (!logo) return null;
  return <img className={className} src={`/logos/${logo.file}`} alt={logo.alt} loading="lazy" />;
}
