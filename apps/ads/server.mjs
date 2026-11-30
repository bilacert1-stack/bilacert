import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { getStaticRoutes, normalizePath, renderHtml, siteUrl } from "./site-data.mjs";

const root = path.dirname(fileURLToPath(import.meta.url));
const assetRoot = path.join(root, "public", "assets");
const port = Number(process.env.PORT || 4173);
const host = process.env.HOST || "127.0.0.1";
const routeSet = new Set(getStaticRoutes());

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function sendText(response, status, contentType, body) {
  response.writeHead(status, { "Content-Type": contentType, "Cache-Control": "no-store" });
  response.end(body);
}

const server = createServer((request, response) => {
  const url = new URL(request.url || "/", `http://${request.headers.host || "127.0.0.1"}`);
  const pathname = decodeURIComponent(url.pathname);

  if (pathname.startsWith("/assets/")) {
    const filePath = path.resolve(assetRoot, `.${pathname.slice("/assets".length)}`);
    if (!filePath.startsWith(`${assetRoot}${path.sep}`) || !existsSync(filePath) || !statSync(filePath).isFile()) {
      sendText(response, 404, "text/plain; charset=utf-8", "Not found");
      return;
    }
    response.writeHead(200, {
      "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream",
      "Cache-Control": "public, max-age=3600",
    });
    createReadStream(filePath).pipe(response);
    return;
  }

  if (pathname === "/robots.txt") {
    sendText(response, 200, "text/plain; charset=utf-8", `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
    return;
  }

  if (pathname === "/sitemap.xml") {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${getStaticRoutes()
      .map((route) => `<url><loc>${siteUrl}${route}</loc></url>`)
      .join("")}</urlset>`;
    sendText(response, 200, "application/xml; charset=utf-8", xml);
    return;
  }

  const route = normalizePath(pathname);
  if (!routeSet.has(route)) {
    sendText(response, 404, "text/html; charset=utf-8", "<!doctype html><title>Page not found | BILACERT</title><h1>Page not found</h1><p><a href='/'>Return to BILACERT</a></p>");
    return;
  }
  sendText(response, 200, "text/html; charset=utf-8", renderHtml(route));
});

server.listen(port, host, () => {
  process.stdout.write(`BILACERT redesign preview ready at http://127.0.0.1:${port}/\n`);
});
