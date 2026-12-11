import {
  siAndroid,
  siDatabricks,
  siDocker,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siJupyter,
  siKubernetes,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siNumpy,
  siPandas,
  siPostgresql,
  siPython,
  siReact,
  siRhinoceros,
  siScikitlearn,
} from "simple-icons";

/** One item on the skills wire. `path` is a 24×24 SVG path; `hex` is the brand colour shown on hover. */
export type WireItem = { name: string; path?: string; hex?: string; mark?: "microsoft" };

const icon = (name: string, si: { path: string; hex: string }): WireItem => ({ name, path: si.path, hex: si.hex });

// Brand marks come from Simple Icons (CC0). Microsoft's marks aren't in that set,
// so its tools share a plain four-square mark drawn in the component.
export const wire: WireItem[] = [
  icon("Python", siPython),
  icon("pandas", siPandas),
  icon("NumPy", siNumpy),
  icon("scikit-learn", siScikitlearn),
  icon("Jupyter", siJupyter),
  icon("Databricks", siDatabricks),
  { name: "Machine learning" },
  { name: "LLM apps" },
  icon("React", siReact),
  icon("Next.js", siNextdotjs),
  icon("Node.js", siNodedotjs),
  icon("Express", siExpress),
  icon("PostgreSQL", siPostgresql),
  icon("MySQL", siMysql),
  icon("Android", siAndroid),
  icon("Docker", siDocker),
  icon("Kubernetes", siKubernetes),
  icon("Git", siGit),
  icon("GitHub", siGithub),
  { name: "Power Apps", mark: "microsoft" },
  { name: "Power Automate", mark: "microsoft" },
  { name: "SharePoint", mark: "microsoft" },
  { name: "Excel", mark: "microsoft" },
  { name: "Financial modeling" },
  icon("Figma", siFigma),
  icon("Rhino 3D", siRhinoceros),
];

const aliases: Record<string, string> = { "Java and Android": "Android", "SQL and MySQL": "MySQL" };

/** Look up a skill's logo by the name used elsewhere in the paper. */
export function wireItem(name: string): WireItem {
  const hit = wire.find((w) => w.name === (aliases[name] ?? name));
  return hit ? { ...hit, name } : { name };
}
