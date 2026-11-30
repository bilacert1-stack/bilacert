import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getStaticRoutes, renderHtml, siteUrl } from "./site-data.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const output = path.join(root, "dist");
const assets = path.join(root, "public", "assets");

rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
cpSync(assets, path.join(output, "assets"), { recursive: true });

for (const route of getStaticRoutes()) {
  const directory = route === "/" ? output : path.join(output, route.slice(1, -1));
  mkdirSync(directory, { recursive: true });
  writeFileSync(path.join(directory, "index.html"), renderHtml(route), "utf8");
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${getStaticRoutes()
  .map((route) => `<url><loc>${siteUrl}${route}</loc></url>`)
  .join("")}</urlset>`;
writeFileSync(path.join(output, "sitemap.xml"), sitemap, "utf8");
writeFileSync(path.join(output, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`, "utf8");
process.stdout.write(`Built ${getStaticRoutes().length} static pages into ${output}\n`);
