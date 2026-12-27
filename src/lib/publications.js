import { content } from "../content.js";
import { norm } from "./text.js";

export const pubs = content.publications;
export const typeLabel = { journal: "Journal", conference: "Conference", review: "Under review", thesis: "Thesis" };
export const authorsOf = p => p.authors.split(",").map(a => a.trim()).filter(Boolean);
export const isMe = name => content.profile.authorMatch.some(m => norm(name).includes(norm(m)));
export const isFirstAuthor = p => p.first ?? isMe(authorsOf(p)[0]);
export const pubLink = p => (p.doi ? `https://doi.org/${p.doi}` : p.url || "");

export const published = pubs.filter(p => p.type === "journal" || p.type === "conference");
export const q1Count = pubs.filter(p => p.q === "Q1").length;
export const totalIF = +pubs.reduce((a, p) => a + (p.ifv || 0), 0).toFixed(1);

const surname = n => n.split(/\s+/).pop();
const apaName = n => { const w = n.split(/\s+/), last = w.pop(); return `${last}, ${w.map(x => `${x[0]}.`).join(" ")}`; };

export function apa(p) {
  const a = authorsOf(p).map(apaName), link = pubLink(p);
  const names = a.length > 1 ? `${a.slice(0, -1).join(", ")}, & ${a.at(-1)}` : a[0];
  return `${names} (${p.year}). ${p.title}. ${p.venue}${p.details ? `, ${p.details}` : ""}.${p.status ? ` ${p.status}.` : ""}${link ? ` ${link}` : ""}`;
}

export function bibtex(p) {
  const skip = ["with", "from", "using", "based", "towards", "novel"];
  const word = norm(p.title).replace(/[^a-z\s]/g, "").split(/\s+/).find(w => w.length > 3 && !skip.includes(w)) || "paper";
  const key = norm(surname(authorsOf(p)[0])).replace(/[^a-z]/g, "") + p.year + word;
  const kind = { journal: "article", conference: "inproceedings", review: "unpublished", thesis: "mastersthesis" }[p.type];
  const rows = [["title", `{${p.title}}`], ["author", authorsOf(p).join(" and ")]];
  if (p.type === "journal") rows.push(["journal", p.venue]);
  if (p.type === "conference") rows.push(["booktitle", p.venue]);
  if (p.type === "thesis") rows.push(["school", p.venue.replace(/^MS Thesis,\s*/, "")]);
  rows.push(["year", String(p.year)]);
  if (p.type === "review") rows.push(["note", `${p.status}, ${p.venue}`]);
  else if (p.details) rows.push(["note", p.details]);
  if (p.doi) rows.push(["doi", p.doi]);
  else if (p.url) rows.push(["url", p.url]);
  return `@${kind}{${key},\n${rows.map(([k, v]) => `  ${k.padEnd(9)} = {${v}}`).join(",\n")}\n}`;
}
