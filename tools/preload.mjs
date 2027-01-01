// node tools/preload.mjs : trägt alle Module als Vorabladung in index.html ein und schreibt dateien.json (Version und Prüfsummen für die App).
// Vor jedem Veröffentlichen ausführen, sonst bekommt die App keine Updates. --check prüft nur.
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs"; import { posix as P } from "node:path"; import { fileURLToPath } from "node:url"; import { createHash } from "node:crypto";
const root = fileURLToPath(new URL("../", import.meta.url)), seen = new Set();
(function walk(f) { if (seen.has(f)) return; seen.add(f); for (const m of readFileSync(root + f, "utf8").matchAll(/(?:^|[;\s])(?:import|export)\b[^;"']*?["'](\.[^"']+)["']/g)) walk(P.join(P.dirname(f), m[1])); })("js/main.js");
const html = readFileSync(root + "index.html", "utf8"), bare = html.replace(/<link rel="modulepreload"[^>]*>\n/g, ""), next = bare.replace("</head>", [...seen].map(f => `<link rel="modulepreload" href="${f}">\n`).join("") + "</head>");
const all = ["index.html", "favicon.ico", "manifest.webmanifest", ...["js", "levels", "css", "assets", "vendor"].flatMap(d => readdirSync(root + d, { recursive: true, withFileTypes: true }).filter(f => f.isFile()).map(f => P.join((f.parentPath ?? f.path).slice(root.length), f.name)))].filter(f => !f.endsWith("vorschau.png")).sort();
const version = readFileSync(root + "js/ui/title.js", "utf8").match(/VERSION = "([\d.]+)"/)[1], hash = f => createHash("sha256").update(f === "index.html" ? next : readFileSync(root + f)).digest("hex");
const json = JSON.stringify({ version, dateien: Object.fromEntries(all.map(f => [f, hash(f)])) }, null, 1) + "\n", old = existsSync(root + "dateien.json") ? readFileSync(root + "dateien.json", "utf8") : "";
for (const f of seen) if (/(^|[^&"'`\w])#[a-z]\w*\s*\(|\|\|=|\?\?=|&&=|\.roundRect\(|\.replaceAll\(|structuredClone/m.test(readFileSync(root + f, "utf8"))) { console.error(f + ": zu neue Schreibweise für ältere Tablets"); process.exit(1); }
if (process.argv.includes("--check")) { if (html !== next || json !== old) { console.error("Veraltet, bitte node tools/preload.mjs ausführen"); process.exit(1); } } else { writeFileSync(root + "index.html", next); writeFileSync(root + "dateien.json", json); }
console.log(`${seen.size} Module vorab, ${all.length} Dateien für die App, Version ${version}`);
