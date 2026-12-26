#!/usr/bin/env node
// Build a self-contained carousel.html from a deck folder's slides.html.
//   node build.mjs <deck-folder>            -> <deck-folder>/carousel.html + lint.json
// Fonts the deck names (bundled or its own @font-face files) and local images are
// inlined as data URIs, so the file works offline, in an artifact, or emailed.
// No dependencies: Node 18+ only.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve, extname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const SKILL = resolve(HERE, "..");
const MIME = { ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".otf": "font/otf",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp",
  ".gif": "image/gif", ".svg": "image/svg+xml", ".avif": "image/avif" };

function dataUri(file) {
  const type = MIME[extname(file).toLowerCase()] || "application/octet-stream";
  return `data:${type};base64,${readFileSync(file).toString("base64")}`;
}
// Replace url(local-file) and src="local-file" with data URIs, resolved against `base`.
function inlineRefs(text, base, missing) {
  const local = (u) => !/^(data:|https?:|blob:|#|\/\/)/i.test(u);
  text = text.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (m, q, u) => {
    if (!local(u)) return m;
    const f = resolve(base, u.split(/[?#]/)[0]);
    if (!existsSync(f)) { missing.push(u); return m; }
    return `url("${dataUri(f)}")`;
  });
  text = text.replace(/(<(?:img|image|source)\b[^>]*?\s(?:src|href|xlink:href)=)(['"])([^'"]+)\2/gi, (m, pre, q, u) => {
    if (!local(u)) return m;
    const f = resolve(base, u.split(/[?#]/)[0]);
    if (!existsSync(f)) { missing.push(u); return m; }
    return `${pre}${q}${dataUri(f)}${q}`;
  });
  return text;
}

// Bundled @font-face rules, keyed by family, included only when the deck names the family.
function bundledFonts(deckText) {
  const css = join(SKILL, "assets/fonts/fonts.css");
  if (!existsSync(css)) return "";
  const src = readFileSync(css, "utf8");
  const blocks = src.match(/@font-face\s*{[^}]*}/g) || [];
  const used = blocks.filter((b) => {
    const fam = (b.match(/font-family:\s*['"]?([^;'"]+)/) || [])[1];
    return fam && new RegExp(`['"\\s,:]${fam.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}['"\\s,;]`, "i").test(deckText);
  });
  return inlineRefs(used.join("\n"), dirname(css), []);
}

// ---------- copy lint: the writing tells, checked on visible text ----------
const OPENERS = ["here's the thing", "let that sink in", "read that again", "nobody is talking about", "nobody talks about",
  "stop scrolling", "this changes everything", "most people don't know", "let's be real", "and honestly?", "steal my",
  "game-changer", "game changer", "unlock the power", "supercharge", "in today's fast-paced", "let's dive in", "dive into",
  "plot twist", "the best part?", "ever wondered", "picture this", "it's not just", "this isn't about", "will change your life",
  "you won't believe", "the secret to", "level up your", "elevate your"];
function lintText(html) {
  const issues = [];
  const body = (html.match(/<main[\s\S]*<\/main>/i) || [html])[0]
    .replace(/<style[\s\S]*?<\/style>/gi, "").replace(/<script[\s\S]*?<\/script>/gi, "");
  const slides = body.split(/<section\b[^>]*class=["'][^"']*\bslide\b/i).slice(1);
  slides.forEach((s, i) => {
    const text = s.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    const low = text.toLowerCase().replace(/[’‘]/g, "'");
    const n = i + 1;
    if (/—/.test(text)) issues.push({ slide: n, level: "error", rule: "em-dash", detail: "em dash in slide copy; use a period, colon or comma" });
    if (/\s–\s/.test(text)) issues.push({ slide: n, level: "error", rule: "en-dash", detail: "spaced en dash used as a dash" });
    if (/\p{Extended_Pictographic}/u.test(text)) issues.push({ slide: n, level: "warn", rule: "emoji", detail: "emoji in slide copy; fine only if the brand truly uses them, never as bullets" });
    for (const o of OPENERS) if (low.includes(o)) issues.push({ slide: n, level: "error", rule: "cliche", detail: `"${o}" reads as AI or bro-marketing copy` });
    if (/\bswipe\b|→\s*$|➡/i.test(text)) issues.push({ slide: n, level: "look", rule: "swipe-cue", detail: "a 'swipe' cue in the copy: fine as a designed brand device on the cover, not as a stock label" });
  });
  return { slides: slides.length, issues };
}

export function build(deckDir) {
  deckDir = resolve(deckDir);
  const srcFile = join(deckDir, "slides.html");
  if (!existsSync(srcFile)) throw new Error(`No slides.html in ${deckDir}`);
  let html = readFileSync(srcFile, "utf8");
  const size = (html.match(/class=["'][^"']*\bcarousel\b[^"']*["'][^>]*data-size=["'](\d+)x(\d+)/i)
    || html.match(/data-size=["'](\d+)x(\d+)["'][^>]*class=["'][^"']*\bcarousel\b/i) || [0, 1080, 1350]);
  const [W, H] = [+size[1], +size[2]];
  const missing = [];
  html = inlineRefs(html, deckDir, missing);
  const fonts = bundledFonts(html);
  const css = readFileSync(join(SKILL, "assets/runtime/carousel.css"), "utf8")
    .replace("size: var(--cw) var(--ch)", `size: ${W}px ${H}px`);
  const js = readFileSync(join(SKILL, "assets/runtime/carousel.js"), "utf8");
  const head = `<style id="carousel-runtime">:root{--cw:${W}px;--ch:${H}px}\n${css}\n${fonts}</style>`;
  html = /<\/head>/i.test(html) ? html.replace(/<\/head>/i, `${head}\n</head>`) : head + html;
  html = /<\/body>/i.test(html) ? html.replace(/<\/body>(?![\s\S]*<\/body>)/i, `<script>${js}</script>\n</body>`) : html + `<script>${js}</script>`;
  const out = join(deckDir, "carousel.html");
  writeFileSync(out, html);
  const lint = lintText(readFileSync(srcFile, "utf8"));
  for (const u of missing) lint.issues.push({ slide: 0, level: "error", rule: "missing-file", detail: `file not found: ${u}` });
  writeFileSync(join(deckDir, "lint.json"), JSON.stringify(lint, null, 2));
  return { out, width: W, height: H, lint, bytes: Buffer.byteLength(html) };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2];
  if (!dir) { console.error("usage: node build.mjs <deck-folder>"); process.exit(1); }
  const r = build(dir);
  console.log(`built ${r.out} (${r.width}x${r.height}, ${(r.bytes / 1024).toFixed(0)} KB, ${r.lint.slides} slides)`);
  for (const i of r.lint.issues) console.log(`  [${i.level}] slide ${i.slide || "-"} ${i.rule}: ${i.detail}`);
}
