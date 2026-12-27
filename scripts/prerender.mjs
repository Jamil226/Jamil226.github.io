// Writes one finished HTML file per page into dist/, so GitHub Pages can serve
// /about from about.html and search engines see the full text.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pages, render } from "../.ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
const attr = s => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

for (const path of [...pages, "/404"]) {
  const { html, meta } = await render(path);
  const file = `dist${path === "/" ? "/index" : path}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, template
    .replace(/<title>.*?<\/title>/, () => `<title>${attr(meta.title)}</title>`)
    .replace(/(property="og:title" content=")[^"]*/, (_, a) => a + attr(meta.title))
    .replace(/((?:name|property)="(?:og:)?description" content=")[^"]*/g, (_, a) => a + attr(meta.description))
    .replace("<!--app-->", () => html));
  console.log(file);
}
rmSync(".ssr", { recursive: true });
