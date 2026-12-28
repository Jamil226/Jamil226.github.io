// Places every paper on three rings, grouped by field. Used by the home portrait and the page banners.
import { pubs } from "./publications.js";

const FIELDS = [
  ["health", "Healthcare AI", ["Medical AI", "Nutrition", "Medical Imaging", "RAG"]],
  ["secure", "Networks and Security", ["Security", "V2X", "Networks", "IoT"]],
  ["vision", "Computer Vision", ["Computer Vision", "Forensics"]],
  ["edu", "Education and Language", ["Education", "NLP", "LLM"]],
];
export const CENTRE = 320, INNER = 150;
const RINGS = [198, 246, 294], GAP = 0.16;
const fieldOf = p => (FIELDS.find(f => (p.tags || []).some(t => f[2].includes(t))) || FIELDS[3])[0];
export const fields = FIELDS.map(([key, name]) => ({ key, name, papers: pubs.filter(p => fieldOf(p) === key) })).filter(f => f.papers.length);

export function paperLayout() {
  const nodes = [], links = [];
  const step = (Math.PI * 2 - GAP * fields.length) / pubs.length;
  let angle = -Math.PI * 0.75;
  fields.forEach(f => {
    f.papers.forEach((p, j) => {
      const n = { p, field: f.key, a: angle + step * (j + 0.5), r: RINGS[(j * 2) % 3], size: +(5.5 + Math.sqrt(p.ifv || 0) * 2.1).toFixed(1), phase: nodes.length * 1.7 };
      n.x = +(CENTRE + Math.cos(n.a) * n.r).toFixed(1); n.y = +(CENTRE + Math.sin(n.a) * n.r).toFixed(1);
      if (j) links.push([nodes.at(-1), n]);
      if (j > 2) links.push([nodes.at(-3), n]);
      nodes.push(n);
    });
    angle += step * f.papers.length + GAP;
  });
  return { nodes, links };
}
