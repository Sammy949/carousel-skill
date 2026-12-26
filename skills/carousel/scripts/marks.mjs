// Seeded generators for hand-made material: tape, torn paper, marker strokes,
// grain, halftone, stickers, and open-pack icons scaled up. Same seed, same
// output; a new seed per carousel gives a new hand.
import { readFileSync } from "node:fs";

export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
const r2 = (n) => Math.round(n * 10) / 10;

// A strip of tape: ragged ends, slight translucency.
export function tape(rand, { color = "#E9D8A6", w = 220, h = 56 } = {}) {
  const pts = [];
  const steps = 6;
  for (let i = 0; i <= steps; i++) pts.push([r2(rand() * 8), r2((h / steps) * i)]);
  for (let i = steps; i >= 0; i--) pts.push([r2(w - rand() * 8), r2((h / steps) * i)]);
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><polygon points="${pts.map((p) => p.join(",")).join(" ")}" fill="${color}" opacity="${r2(0.72 + rand() * 0.15)}"/></svg>`;
}

// A torn paper scrap: rectangle whose edges wander.
export function scrap(rand, { color = "#2F4BD8", w = 800, h = 420, tear = 10 } = {}) {
  const edge = (x0, y0, x1, y1) => {
    const out = [];
    const n = Math.max(6, Math.round(Math.hypot(x1 - x0, y1 - y0) / (16 + rand() * 14)));
    for (let i = 0; i < n; i++) {
      const t = i / n;
      out.push([r2(x0 + (x1 - x0) * t + (rand() - 0.5) * tear * 0.6), r2(y0 + (y1 - y0) * t + (rand() - 0.5) * tear)]);
    }
    return out;
  };
  const pts = [...edge(0, 0, w, 0), ...edge(w, 0, w, h).map(([x, y]) => [x + (y - y), y]), ...edge(w, h, 0, h), ...edge(0, h, 0, 0)];
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><polygon points="${pts.map((p) => p.join(",")).join(" ")}" fill="${color}"/></svg>`;
}

// A marker underline: one or two loose passes.
export function underline(rand, { w = 600, color = "#C8432B", stroke = 10, passes = 1 } = {}) {
  let d = "";
  for (let p = 0; p < passes; p++) {
    const y = 20 + p * 10 + rand() * 6;
    d += `M${r2(rand() * 20)} ${r2(y + rand() * 8)} C ${r2(w * 0.3)} ${r2(y - 10 - rand() * 10)}, ${r2(w * 0.6)} ${r2(y + 8 + rand() * 10)}, ${r2(w - rand() * 20)} ${r2(y - 4 + rand() * 8)} `;
  }
  return `<svg width="${w}" height="50" viewBox="0 0 ${w} 50" style="overflow:visible"><path d="${d}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round"/></svg>`;
}

// A hand-drawn ring around something: an ellipse that doesn't quite close.
export function ring(rand, { w = 420, h = 200, color = "#C8432B", stroke = 8 } = {}) {
  const cx = w / 2, cy = h / 2, pts = [];
  const start = rand() * Math.PI * 2, turns = 1.08 + rand() * 0.1;
  for (let i = 0; i <= 40; i++) {
    const a = start + (i / 40) * Math.PI * 2 * turns;
    const k = 1 + (rand() - 0.5) * 0.06;
    pts.push([r2(cx + Math.cos(a) * (w / 2 - stroke) * k), r2(cy + Math.sin(a) * (h / 2 - stroke) * k)]);
  }
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><polyline points="${pts.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

// A drawn arrow with a curve and an open head.
export function arrow(rand, { w = 260, h = 160, color = "#1E1B16", stroke = 7 } = {}) {
  const bend = 30 + rand() * 50;
  const ex = w - 12, ey = h - 20 - rand() * 30;
  const head = 26;
  const ang = Math.atan2(ey - (h / 2 - bend), ex - w * 0.6);
  const hx = (a) => r2(ex - Math.cos(ang + a) * head), hy = (a) => r2(ey - Math.sin(ang + a) * head);
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="overflow:visible"><path d="M12 ${r2(20 + rand() * 20)} Q ${r2(w * 0.6)} ${r2(h / 2 - bend)} ${ex} ${r2(ey)} M${hx(0.5)} ${hy(0.5)} L${ex} ${r2(ey)} L${hx(-0.5)} ${hy(-0.5)}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

// Film grain as a CSS background (SVG noise), laid over a colour.
export function grain({ freq = 0.8, opacity = 0.09 } = {}) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${opacity * 4} 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`;
  // base64, so a build step that inlines url(...) references leaves it alone
  return `url("data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}")`;
}

// One icon from an open pack, scaled up as a signature shape.
// Stroke stays heavy at size: pass the stroke you want in slide pixels.
export function bigIcon(file, { size = 1000, color = "#C8432B", strokePx = 54 } = {}) {
  size = size ?? 1000; color = color ?? "#C8432B"; strokePx = strokePx ?? 54;
  const raw = readFileSync(file, "utf8").replace(/<!--.*?-->/gs, "");
  const sw = r2((strokePx / size) * 24);
  return raw
    .replace(/class="[^"]*"/, "")
    .replace(/width="24"/, `width="${size}"`)
    .replace(/height="24"/, `height="${size}"`)
    .replace(/stroke="currentColor"/, `stroke="${color}"`)
    .replace(/stroke-width="2"/, `stroke-width="${sw}"`);
}

// ---------- command line ----------
// node scripts/marks.mjs <kind> --seed 7 [--color "#E9C46A"] [--w 220] [--h 56] ...
// kinds: tape, scrap, underline, ring, arrow, grain, icon <file.svg>
// Prints SVG (or, for grain, a CSS background value) to paste into slides.html.
import { fileURLToPath } from "node:url";
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const [kind, ...rest] = process.argv.slice(2);
  const opts = {}, pos = [];
  for (let i = 0; i < rest.length; i++) {
    if (rest[i].startsWith("--")) {
      const k = rest[i].slice(2), v = rest[i + 1];
      opts[k] = isNaN(Number(v)) ? v : Number(v);
      i++;
    } else pos.push(rest[i]);
  }
  const seed = opts.seed ?? Math.floor(Math.random() * 1e9);
  delete opts.seed;
  const rand = rng(seed);
  const makers = { tape, scrap, underline, ring, arrow };
  let out;
  if (kind === "grain") out = grain(opts);
  else if (kind === "icon") {
    if (!pos[0]) { console.error("icon needs an SVG file path"); process.exit(1); }
    out = bigIcon(pos[0], { size: opts.size, color: opts.color, strokePx: opts.stroke });
  } else if (makers[kind]) {
    if (opts.stroke !== undefined) opts.stroke = Number(opts.stroke);
    out = makers[kind](rand, opts);
  } else {
    console.error("kinds: tape, scrap, underline, ring, arrow, grain, icon <file.svg>");
    process.exit(1);
  }
  if (kind !== "grain" && kind !== "icon") console.error(`seed ${seed}`);
  console.log(out);
}
