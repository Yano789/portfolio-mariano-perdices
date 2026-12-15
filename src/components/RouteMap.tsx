import { geoNaturalEarth1, geoPath, geoGraticule10, geoInterpolate } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { FeatureCollection, LineString } from "geojson";
import land110 from "world-atlas/land-110m.json";

/** Places on the route, west to east as the map lays them out. */
const stops = [
  { name: "Madrid", lonlat: [-3.7, 40.4] as [number, number], note: "IE exchange, 2026", dx: 0, dy: -24, anchor: "middle" },
  { name: "Singapore", lonlat: [103.8, 1.35] as [number, number], note: "SUTD, since 2023", dx: -8, dy: 22, anchor: "end" },
  { name: "Cebu", lonlat: [123.9, 10.3] as [number, number], note: "Home, to 2022", dx: 9, dy: -6, anchor: "start" },
  { name: "Berkeley", lonlat: [-122.27, 37.87] as [number, number], note: "Summer, 2024", dx: 0, dy: -24, anchor: "middle" },
] as const;

/** Legs travelled, in order. */
const legs: [string, string, string][] = [
  ["Cebu", "Singapore", "2022"],
  ["Singapore", "Berkeley", "2024"],
  ["Singapore", "Madrid", "2026"],
];

const W = 720;
const H = 330;

/**
 * A route map in the manner of an old airline timetable: Pacific-centred so every
 * leg reads as one unbroken arc, land in a halftone screen, ink graticule.
 * Rendered on the server; the page ships plain SVG.
 */
export function RouteMap({ className = "" }: { className?: string }) {
  const topo = land110 as unknown as Topology<{ land: GeometryCollection }>;
  const land = feature(topo, topo.objects.land) as unknown as FeatureCollection;

  // Pacific-centred, then fitted so all four stops sit inside the frame with room for labels.
  const projection = geoNaturalEarth1().rotate([-60, 0]);
  projection.fitExtent(
    [
      [70, 40],
      [W - 70, H - 46],
    ],
    { type: "MultiPoint", coordinates: [...stops.map((s) => s.lonlat), [60, 58], [60, -8]] },
  );
  const path = geoPath(projection);

  const at = (name: string) => stops.find((s) => s.name === name)!.lonlat;
  const arc = (a: [number, number], b: [number, number]): LineString => {
    const f = geoInterpolate(a, b);
    return { type: "LineString", coordinates: Array.from({ length: 41 }, (_, i) => f(i / 40)) };
  };

  return (
    <figure className={`route-map ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby="route-title">
        <title id="route-title">Map of the route from Cebu to Singapore, then to Berkeley in 2024 and Madrid in 2026.</title>
        <defs>
          <pattern id="rm-dots" width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="0.9" className="rm-dot" />
          </pattern>
          <clipPath id="rm-clip">
            <rect x="0" y="0" width={W} height={H} />
          </clipPath>
        </defs>
        <g clipPath="url(#rm-clip)">
          <path d={path(geoGraticule10()) ?? ""} className="rm-grid" />
          <path d={path(land) ?? ""} className="rm-land" fill="url(#rm-dots)" />
          {legs.map(([from, to, year], i) => {
            const d = path(arc(at(from), at(to))) ?? "";
            // The dashed leg shows through a solid mask that draws itself in when the page opens.
            return (
              <g key={`${from}-${to}`}>
                <mask id={`rm-m${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
                  <path d={d} className="rm-leg-mask" pathLength={1} style={{ ["--i" as string]: i }} />
                </mask>
                <path d={d} className="rm-leg" data-year={year} mask={`url(#rm-m${i})`} />
              </g>
            );
          })}
          {stops.map((s) => {
            const [x, y] = projection(s.lonlat)!;
            return (
              <g key={s.name} className="rm-place" transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
                <circle r="4.5" className="rm-stop" />
                <circle r="1.6" className="rm-stop-core" />
                <text x={s.dx} y={s.dy} textAnchor={s.anchor} className="rm-name">
                  {s.name}
                </text>
                <text x={s.dx} y={s.dy + 15} textAnchor={s.anchor} className="rm-note">
                  {s.note}
                </text>
              </g>
            );
          })}
        </g>
        <rect x="0.5" y="0.5" width={W - 1} height={H - 1} className="rm-frame" />
      </svg>
      <figcaption>
        <strong>Map.</strong> Four cities, three moves: Cebu to Singapore in 2022, then a summer in Berkeley and a semester in
        Madrid.
      </figcaption>
    </figure>
  );
}
