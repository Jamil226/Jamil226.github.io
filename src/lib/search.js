import { content as D } from "../content.js";
import { pubs, typeLabel } from "./publications.js";
import { norm, tokens } from "./text.js";

const P = D.profile;
let index;

function build() {
  const list = [];
  const add = (type, title, sub, url, extra = "", weight = 0) => list.push({ type, title, sub, url, weight, hay: norm([title, sub, extra].join(" ")), name: norm(title) });
  [["./", "Home"], ["about", "About & CV"], ["blog", "Blog"], ["research", "Research & Publications"], ["development", "Development"], ["teaching", "Teaching"], ["consultancy", "Consulting & Services"], ["research#grants", "Grants & Funding"], ["./#contact", "Contact"]]
    .forEach(([u, t]) => add("Page", t, "", u, t === "Contact" ? `${P.email} ${P.location} ${P.affiliation} email` : t === "About & CV" ? P.bio.join(" ") : "", 3));
  pubs.forEach(p => add(typeLabel[p.type], p.title, `${p.venue} · ${p.year}`, `research#p-${p.id}`, [p.authors, ...(p.tags || []), p.details, p.doi, p.award, p.q].join(" "), 2));
  D.areas.items.forEach(a => add("Research Area", a.title, a.text, `research?topic=${encodeURIComponent(a.match[0])}`, a.match.join(" "), 1));
  D.interests.forEach(i => add("Research Interest", i, "", "research#interests"));
  D.grants.forEach(g => add("Grant", g.title, g.code, "research#grants", `${g.funder} ${g.role} ${g.text}`, 1));
  D.products.forEach(p => add("Development", p.name, p.field, "development#products", p.blurb));
  D.clients.forEach(c => add("Client", c.name, c.what, "development#clients", c.url));
  D.courses.forEach(c => add("Course", c.title, `${c.where} · ${c.when}`, "teaching#courses", `${c.sub} ${c.text} ${c.repos.map(r => r.label).join(" ")}`));
  D.fyps.forEach(f => add("Student Project", f.name, f.what, "teaching#fyps", f.kind));
  D.committees.forEach(c => add("Committee", c.name, `${c.role} · ${c.level}`, "teaching#committees"));
  D.consulting.forEach(c => add("Consulting", c.title, c.role, "consultancy#current", c.text));
  D.services.forEach(v => add("Service", v.title, "Consultancy", "consultancy#services", `${v.text} ${v.deliver.join(" ")}`, 2));
  D.experience.forEach(e => add("Experience", e.role, `${e.org} · ${e.period}`, "about#journey", e.points.join(" ")));
  D.education.forEach(e => add("Education", e.degree, `${e.school} · ${e.years}`, "about#education", `${e.note} ${e.supervisor.name} ${e.detail}`));
  D.honors.forEach(h => add("Honour", h.title, `${h.org} · ${h.year}`, "about#honors", h.text));
  D.skills.forEach(s => s.items.forEach(i => add("Skill", i, s.group, "about#skills")));
  D.certifications.forEach(c => add("Certification", c.group, c.when, "about#certifications", c.items));
  D.posts.forEach(n => add("Blog", n.title, `${n.tag} · ${n.date}`, n.body ? `blog/${n.id}` : `blog#b-${n.id}`, [n.summary, ...(n.body || [])].join(" ")));
  P.socials.forEach(s => add("Profile", s.label, s.url.replace(/^https?:\/\//, ""), s.url));
  add("Action", "Message on WhatsApp", P.whatsapp.number, P.whatsapp.url, "contact phone chat", 2);
  add("Action", "Download CV", "PDF", P.cv, "resume curriculum vitae", 2);
  add("Action", "Copy Email Address", P.email, "action:copy-email", "contact mail", 2);
  add("Action", "Toggle Dark Mode", "", "action:toggle-theme", "theme light", 1);
  return list;
}

export function search(q) {
  index ??= build();
  const toks = tokens(q);
  if (!toks.length) return index.filter(i => i.type === "Page" || i.type === "Action");
  const score = it => toks.reduce((s, t) => s + (it.name.startsWith(t) ? 6 : it.name.includes(` ${t}`) ? 4 : it.name.includes(t) ? 3 : 1), it.weight);
  return index.filter(it => toks.every(t => it.hay.includes(t))).map(it => [score(it), it]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
}
