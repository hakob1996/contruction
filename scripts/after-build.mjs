/* After the build: make every address of the website answer.

   The website is one page that draws all the others itself. A host that knows this (Netlify, Vercel) sends that one
   page for every address. GitHub Pages does not, so the page is copied to the address of each page here, and to
   404.html for any address that is not listed. A site map is written for search engines. */
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { SERVICES } from "../src/data/services.js";

const SITE = "https://hakob1996.github.io/contruction";
const dist = new URL("../dist/", import.meta.url).pathname;
const projects = JSON.parse(readFileSync(dist + "data/projects.json", "utf8"));
const pages = [
  "services",
  ...SERVICES.map((s) => `services/${s.slug}`),
  "projects",
  ...projects.map((p) => `projects/${p.slug}`),
  "pricing",
  "financing",
  "service-area",
  "about",
  "faq",
  "reviews",
  "contact",
  "book",
];
for (const p of pages) {
  mkdirSync(dist + p, { recursive: true });
  copyFileSync(dist + "index.html", dist + p + "/index.html");
}
copyFileSync(dist + "index.html", dist + "404.html");
writeFileSync(dist + ".nojekyll", "");
writeFileSync(
  dist + "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    ["", ...pages].map((p) => `  <url><loc>${SITE}/${p}</loc></url>`).join("\n") +
    `\n</urlset>\n`,
);
console.log(`${pages.length + 1} pages answer, and 404.html for the rest`);
