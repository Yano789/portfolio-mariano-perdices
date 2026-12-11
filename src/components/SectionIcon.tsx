/**
 * Section logos, the small engraved marks papers put on their section fronts.
 * Line drawings on a 24×24 grid, stroked in currentColor.
 */
const icons: Record<string, React.ReactNode> = {
  Business: (
    <>
      <rect x="3" y="7.5" width="18" height="12" rx="1.5" />
      <path d="M9 7.5V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5v2M3 12.5h18M11 12.5v2h2v-2" />
    </>
  ),
  Technology: (
    <>
      <rect x="6.5" y="6.5" width="11" height="11" rx="1" />
      <rect x="9.5" y="9.5" width="5" height="5" />
      <path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3" />
    </>
  ),
  Campus: (
    <>
      <path d="M2.5 9.5 12 5l9.5 4.5L12 14z" />
      <path d="M6.5 11.5v4.2c1.6 1.5 3.4 2.3 5.5 2.3s3.9-.8 5.5-2.3v-4.2M21.5 9.5v5.5" />
    </>
  ),
  Opinion: (
    <>
      <path d="M19.5 3.5c-6 1-11 6-12.5 13l-1.5 4" />
      <path d="M19.5 3.5c.5 4-1.5 8.5-6 10.5-2 .9-4 1.2-6.5 2.5" />
      <path d="M9.5 12.5c2-.3 4-1.3 5.5-3" />
    </>
  ),
  Sports: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 3.5c-2 3-2.3 6.5-.8 9.5M20.2 9.8c-3.5-.6-6.8.6-9 3.2M6.3 18.4c1.2-3.3 3.6-5.2 4.9-5.4M12 3.5c3.5 1.5 6 4.6 6.5 8.5M3.6 10.8c2 2.8 5 4.2 8.4 4M11.2 13c1.3 3 4 5 7.2 5" />
    </>
  ),
  Arts: (
    <>
      <path d="M9 17.5V5.5l11-2v12" />
      <circle cx="6.5" cy="17.5" r="2.5" />
      <circle cx="17.5" cy="15.5" r="2.5" />
      <path d="M9 9.5l11-2" />
    </>
  ),
  Society: (
    <>
      <circle cx="12" cy="14.5" r="5.5" />
      <path d="M8.5 10.3 6 3.5h4l2 4.5 2-4.5h4l-2.5 6.8" />
      <path d="m12 12 1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z" />
    </>
  ),
  Comics: (
    <>
      <path d="M4 5.5h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9l-4.5 3.5v-3.5H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z" />
      <path d="M7.5 10h9M7.5 13h6" />
    </>
  ),
  Puzzles: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" />
      <path d="M3.5 9.2h17M3.5 14.8h17M9.2 3.5v17M14.8 3.5v17" />
      <path d="M3.5 3.5h5.7v5.7H3.5zM14.8 14.8h5.7v5.7h-5.7z" fill="currentColor" />
    </>
  ),
  Globe: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M3.5 12h17M12 3.5c2.4 2.3 3.6 5.2 3.6 8.5s-1.2 6.2-3.6 8.5c-2.4-2.3-3.6-5.2-3.6-8.5S9.6 5.8 12 3.5z" />
    </>
  ),
  Languages: (
    <>
      <path d="M3.5 5.5h10v7h-5l-3 2.5v-2.5h-2z" />
      <path d="M16 9.5h4.5v7h-2v2.5l-3-2.5h-5v-2" />
    </>
  ),
  Classifieds: (
    <>
      <path d="M3.5 10v4h3l7 4.5v-13l-7 4.5z" />
      <path d="M17 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11" />
    </>
  ),
};

export function SectionIcon({ name, className = "section-icon" }: { name: string; className?: string }) {
  const icon = icons[name];
  if (!icon) return null;
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icon}
    </svg>
  );
}
