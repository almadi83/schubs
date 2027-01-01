// node tools/preload.mjs : trägt alle Module als Vorabladung in index.html ein (--check prüft nur). Nach neuen Dateien ausführen.
import { readFileSync, writeFileSync } from "node:fs"; import { posix as P } from "node:path"; import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url)), seen = new Set();
(function walk(f) { if (seen.has(f)) return; seen.add(f); for (const m of readFileSync(root + f, "utf8").matchAll(/(?:^|[;\s])(?:import|export)\b[^;"']*?["'](\.[^"']+)["']/g)) walk(P.join(P.dirname(f), m[1])); })("js/main.js");
const html = readFileSync(root + "index.html", "utf8"), bare = html.replace(/<link rel="modulepreload"[^>]*>\n/g, ""), next = bare.replace("</head>", [...seen].map(f => `<link rel="modulepreload" href="${f}">\n`).join("") + "</head>");
if (process.argv.includes("--check")) { if (html !== next) { console.error("index.html: Vorabladung veraltet, bitte node tools/preload.mjs"); process.exit(1); } } else writeFileSync(root + "index.html", next);
console.log(seen.size + " Module vorab geladen");
