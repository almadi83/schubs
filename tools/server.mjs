// Kleiner lokaler Server: node tools/server.mjs [port]
import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const T = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".json": "application/json", ".webmanifest": "application/manifest+json", ".png": "image/png" };
export function serve(port = 8080) {
  return new Promise(ok => { const s = http.createServer((q, r) => {
    let f = path.join(root, decodeURIComponent(new URL(q.url, "http://x").pathname)); if (f.endsWith(path.sep)) f += "index.html";
    if (!f.startsWith(root)) { r.writeHead(403).end(); return; }
    fs.readFile(f, (e, d) => e ? r.writeHead(404).end() : r.writeHead(200, { "content-type": T[path.extname(f)] || "text/plain", "cache-control": "no-store" }).end(d));
  }).listen(port, () => ok(s)); });
}
if (process.argv[1] === fileURLToPath(import.meta.url)) { const p = +process.argv[2] || 8080; await serve(p); console.log("http://localhost:" + p); }
