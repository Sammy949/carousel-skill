#!/usr/bin/env node
// Render a deck: build carousel.html, check it, and export PNGs, a PDF and a contact sheet.
//   node render.mjs <deck-folder> [--only 3,5] [--no-pdf]
// Output: <deck-folder>/out/<name>-01.png ..., carousel.pdf, sheet.png, check.json
// Needs a Chrome or Chromium binary. Set CAROUSEL_CHROME to point at one if it isn't found.
// Exit code 2 means no browser: hand over carousel.html, which exports PNGs itself.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { homedir, platform, tmpdir } from "node:os";
import { pathToFileURL } from "node:url";
import { build } from "./build.mjs";

function findChrome() {
  const env = [process.env.CAROUSEL_CHROME, process.env.CHROME_PATH, process.env.PUPPETEER_EXECUTABLE_PATH, process.env.HYPERFRAMES_BROWSER_PATH];
  for (const p of env) if (p && existsSync(p)) return p;
  const names = ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome", "headless_shell", "chrome-headless-shell", "msedge", "microsoft-edge"];
  for (const n of names) {
    const r = spawnSync(platform() === "win32" ? "where" : "which", [n], { encoding: "utf8" });
    if (r.status === 0 && r.stdout.trim()) return r.stdout.trim().split(/\r?\n/)[0];
  }
  const fixed = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  ];
  for (const p of fixed) if (existsSync(p)) return p;
  // Browsers that Playwright or Puppeteer downloaded earlier.
  for (const root of [join(homedir(), ".cache/ms-playwright"), join(homedir(), "Library/Caches/ms-playwright"), join(homedir(), ".cache/puppeteer")]) {
    if (!existsSync(root)) continue;
    const stack = [[root, 0]];
    while (stack.length) {
      const [d, depth] = stack.pop();
      let entries = []; try { entries = readdirSync(d, { withFileTypes: true }); } catch { continue; }
      for (const e of entries) {
        const p = join(d, e.name);
        if (e.isFile() && /^(chrome|chromium|headless_shell|chrome-headless-shell|Chromium)$/.test(e.name)) return p;
        if ((e.isDirectory() || e.isSymbolicLink()) && depth < 5) stack.push([p, depth + 1]);
      }
    }
  }
  return null;
}

function chrome(bin, args, url, timeout = 60000) {
  const profile = join(tmpdir(), `carousel-chrome-${process.pid}`);
  const base = ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    "--allow-file-access-from-files", "--no-first-run", "--no-default-browser-check", `--user-data-dir=${profile}`, "--virtual-time-budget=6000"];
  try {
    return execFileSync(bin, [...base, ...args, url], { encoding: "utf8", timeout, maxBuffer: 64 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
  } finally { try { rmSync(profile, { recursive: true, force: true }); } catch {} }
}

function pngSize(file) {
  const b = readFileSync(file); return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

const args = process.argv.slice(2);
const dir = args.find((a) => !a.startsWith("--"));
if (!dir) { console.error("usage: node render.mjs <deck-folder> [--only 1,3] [--no-pdf]"); process.exit(1); }
const onlyArg = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;
const deck = resolve(dir);

const b = build(deck);
console.log(`built carousel.html (${b.width}x${b.height}, ${b.lint.slides} slides, ${(b.bytes / 1024).toFixed(0)} KB)`);
const bin = findChrome();
if (!bin) {
  console.log("NO_BROWSER: no Chrome/Chromium found. Hand over carousel.html: opened in a browser it shows the slides and downloads PNGs.");
  process.exit(2);
}
const out = join(deck, "out"); mkdirSync(out, { recursive: true });
const url = pathToFileURL(b.out).href;
const name = (readFileSync(b.out, "utf8").match(/<title>([^<]*)<\/title>/i)?.[1] || "carousel").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "carousel";

// 1. Check
const dom = chrome(bin, ["--dump-dom", `--window-size=${b.width},${b.height}`], url + "?check");
const m = dom.match(/<script[^>]*id="carousel-check"[^>]*>([\s\S]*?)<\/script>/);
let check = null;
if (m) { check = JSON.parse(m[1].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&")); writeFileSync(join(out, "check.json"), JSON.stringify({ ...check, lint: b.lint }, null, 2)); }
else console.log("warning: the check did not run (no result in the page)");

// 2. Slides
const n = check ? check.slides.length : b.lint.slides;
const list = onlyArg ? onlyArg.split(",").map(Number).filter((x) => x >= 1 && x <= n) : Array.from({ length: n }, (_, i) => i + 1);
if (!onlyArg) for (const f of readdirSync(out)) if (/-\d\d\.png$/.test(f)) rmSync(join(out, f));
for (const k of list) {
  const file = join(out, `${name}-${String(k).padStart(2, "0")}.png`);
  chrome(bin, [`--screenshot=${file}`, `--window-size=${b.width},${b.height}`], `${url}?slide=${k}`);
  const [w, h] = pngSize(file);
  if (w !== b.width || h !== b.height) console.log(`warning: ${file} is ${w}x${h}, expected ${b.width}x${b.height}`);
}
console.log(`rendered ${list.length} slide PNG(s) to ${out}`);

// 3. Contact sheet with the profile-grid crop of the cover
const cols = Math.min(5, n), cellW = Math.round(b.width * 0.3) + 28;
const sheetW = 80 + cols * cellW, rows = Math.ceil(n / cols);
const sheetH = 80 + rows * (Math.round(b.height * 0.3) + 60) + 520;
chrome(bin, [`--screenshot=${join(out, "sheet.png")}`, `--window-size=${sheetW},${sheetH}`], `${url}?sheet`);
console.log(`contact sheet: ${join(out, "sheet.png")}`);

// 4. PDF for LinkedIn (one slide per page)
if (!args.includes("--no-pdf")) {
  const pdf = join(out, `${name}.pdf`);
  chrome(bin, [`--print-to-pdf=${pdf}`, "--no-pdf-header-footer", "--print-to-pdf-no-header"], url);
  const pages = (readFileSync(pdf, "latin1").match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`pdf: ${pdf} (${pages} page${pages === 1 ? "" : "s"})`);
  if (pages !== n) console.log(`warning: the PDF has ${pages} pages for ${n} slides; a slide may be splitting across pages`);
}

// 5. Report
const all = [...(b.lint.issues || []).map((i) => ({ ...i, from: "copy" }))];
if (check) for (const s of check.slides) for (const i of s.issues) all.push({ ...i, slide: s.slide, from: "layout" });
if (check?.unloaded?.length) all.push({ slide: 0, level: "warn", rule: "font-not-bundled", detail: `not a bundled or embedded font, so it renders differently on other machines: ${check.unloaded.join(", ")}`, from: "fonts" });
const errors = all.filter((i) => i.level === "error"), warns = all.filter((i) => i.level === "warn"), looks = all.filter((i) => i.level === "look");
console.log(`\ncheck: ${errors.length} error(s), ${warns.length} warning(s), ${looks.length} to look at by eye`);
for (const i of [...errors, ...warns, ...looks]) console.log(`  [${i.level}] slide ${i.slide || "-"} ${i.rule}${i.text ? ` "${i.text}"` : ""}: ${i.detail}`);
console.log("\nNow look at sheet.png and every slide PNG yourself before handing over. The check catches measurable problems only.");
