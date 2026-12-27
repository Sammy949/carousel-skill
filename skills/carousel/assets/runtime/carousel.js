/* carousel runtime. Modes, chosen by the URL:
     (none)      viewer: every slide, scaled to fit, with PNG download buttons
     ?slide=N    one slide at its real size, for screenshots
     ?sheet      contact sheet plus the profile-grid crop of the cover
     ?check      measures every slide and writes JSON into #carousel-check
   Printing (Ctrl/Cmd+P, or headless --print-to-pdf) gives one slide per page. */
(function () {
  "use strict";
  var deck = document.querySelector(".carousel");
  if (!deck) return;
  var slides = Array.prototype.slice.call(deck.querySelectorAll(".slide"));
  var W = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--cw"), 10) || 1080;
  var H = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--ch"), 10) || 1350;
  var q = new URLSearchParams(location.search);
  var name = (document.title || "carousel").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "carousel";

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function wrap(el, cls, scale) {
    // frame > box (the scaled footprint) > scaler (real size, transformed) > slide
    var frame = document.createElement("div"); frame.className = cls;
    var box = document.createElement("div"); box.className = "cr-box";
    box.style.width = W * scale + "px"; box.style.height = H * scale + "px"; box.style.overflow = "hidden";
    var s = document.createElement("div"); s.className = "cr-scale";
    s.style.width = W + "px"; s.style.height = H + "px"; s.style.transform = "scale(" + scale + ")";
    el.parentNode.insertBefore(frame, el);
    s.appendChild(el); box.appendChild(s); frame.appendChild(box);
    frame.style.width = W * scale + "px";
    return frame;
  }

  if (q.has("slide")) {
    document.body.classList.add("cr-single");
    var i = Math.max(1, Math.min(slides.length, parseInt(q.get("slide"), 10) || 1)) - 1;
    slides[i].classList.add("cr-on");
    return;
  }

  if (q.has("check")) {
    document.body.classList.add("cr-check");
    var done = function () { runCheck(); };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { setTimeout(done, 50); });
    return;
  }

  if (q.has("sheet")) {
    document.body.classList.add("cr-sheet");
    var wrapEl = document.createElement("div"); wrapEl.className = "cr-sheet-wrap";
    var grid = document.createElement("div"); grid.className = "cr-sheet-grid";
    var sc = 0.3;
    var cover = slides[0] && slides[0].cloneNode(true);
    slides.forEach(function (sl, k) {
      var cell = wrap(sl, "cr-sheet-cell", sc);
      var p = document.createElement("p"); p.className = "cr-cap"; p.textContent = pad(k + 1); cell.appendChild(p);
      grid.appendChild(cell);
    });
    deck.appendChild(wrapEl); wrapEl.appendChild(grid);
    if (cover) {
      // The profile grid shows posts at 3:4. A taller post is cropped to its centre.
      var prev = document.createElement("div"); prev.className = "cr-grid-preview";
      var gw = 300, gh = 400, cropW = Math.min(W, H * 3 / 4), cropH = Math.min(H, W * 4 / 3);
      var k2 = gw / cropW;
      var crop = document.createElement("div"); crop.className = "cr-crop";
      crop.style.width = gw + "px"; crop.style.height = gh + "px";
      var s2 = document.createElement("div"); s2.className = "cr-scale carousel";
      s2.style.transform = "scale(" + k2 + ")";
      s2.style.left = (-(W - cropW) / 2 * k2) + "px"; s2.style.top = (-(H - cropH) / 2 * k2) + "px";
      s2.appendChild(cover); crop.appendChild(s2);
      var tiny = crop.cloneNode(true); var t = 0.4;
      tiny.style.width = gw * t + "px"; tiny.style.height = gh * t + "px";
      tiny.firstChild.style.transform = "scale(" + k2 * t + ")";
      tiny.firstChild.style.left = (-(W - cropW) / 2 * k2 * t) + "px"; tiny.firstChild.style.top = (-(H - cropH) / 2 * k2 * t) + "px";
      var lab = document.createElement("p"); lab.className = "cr-cap"; lab.textContent = "Cover as the profile grid crops it (3:4), at two sizes. Still readable small?";
      prev.appendChild(crop); prev.appendChild(tiny); prev.appendChild(lab);
      wrapEl.appendChild(prev);
    }
    return;
  }

  // ---------------- viewer ----------------
  document.body.classList.add("cr-viewer");
  var bar = document.createElement("div"); bar.className = "cr-bar";
  bar.innerHTML = '<strong></strong><span class="cr-status" role="status"></span>' +
    '<button type="button" data-all>Download all PNGs</button><button type="button" data-pdf>Save PDF</button>';
  bar.querySelector("strong").textContent = document.title || "Carousel";
  document.body.insertBefore(bar, document.body.firstChild);
  var status = bar.querySelector(".cr-status");

  function fit() {
    var avail = Math.min(window.innerHeight - 140, 720);
    return Math.max(0.2, Math.min(0.6, avail / H));
  }
  var scale = fit();
  slides.forEach(function (sl, k) {
    var f = wrap(sl, "cr-frame", scale);
    var lab = document.createElement("div"); lab.className = "cr-label";
    lab.innerHTML = "<span>" + pad(k + 1) + "</span><button type=\"button\">PNG</button>";
    lab.querySelector("button").addEventListener("click", function () { exportSlides([k]); });
    f.appendChild(lab);
  });

  var lib = null;
  function loadLib() {
    if (lib) return Promise.resolve(lib);
    return import("https://cdn.jsdelivr.net/npm/modern-screenshot@4.7.0/dist/index.mjs").then(function (m) { lib = m; return m; });
  }
  function save(filename, dataUrl) {
    // Inside a Claude artifact, downloads go through the host; elsewhere a plain link works.
    try {
      if (window.claude && typeof window.claude.use === "function") {
        return window.claude.use("downloads").then(function (d) {
          if (!d) throw new Error("downloads unavailable");
          return fetch(dataUrl).then(function (r) { return r.blob(); }).then(function (b) { return d.save({ filename: filename, data: b }); });
        });
      }
    } catch (e) { /* fall through */ }
    var a = document.createElement("a"); a.href = dataUrl; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    return Promise.resolve();
  }
  function exportSlides(list) {
    var btns = bar.querySelectorAll("button"); btns.forEach(function (b) { b.disabled = true; });
    status.textContent = "Preparing…";
    loadLib().then(function (m) {
      var chain = Promise.resolve();
      list.forEach(function (k) {
        chain = chain.then(function () {
          status.textContent = "Slide " + (k + 1) + " of " + slides.length + "…";
          return m.domToPng(slides[k], { width: W, height: H, scale: 1 }).then(function (url) {
            return save(name + "-" + pad(k + 1) + ".png", url);
          });
        });
      });
      return chain;
    }).then(function () {
      status.textContent = "Saved " + list.length + (list.length === 1 ? " slide." : " slides.");
    }, function (e) {
      status.textContent = "Export failed (" + (e && e.message ? e.message : e) + "). Ask the agent to render the PNGs, or screenshot each slide.";
    }).then(function () { btns.forEach(function (b) { b.disabled = false; }); });
  }
  bar.querySelector("[data-all]").addEventListener("click", function () { exportSlides(slides.map(function (_, k) { return k; })); });
  bar.querySelector("[data-pdf]").addEventListener("click", function () { window.print(); });

  // ---------------- check ----------------
  function runCheck() {
    var out = { width: W, height: H, slides: [], fonts: [] };
    var SAFE_X = (W - Math.min(W, H * 3 / 4)) / 2; // grid crop on each side, cover only
    var EDGE = 60;
    function parse(c) {
      var m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null;
      var p = m[1].split(/[ ,/]+/).filter(Boolean).map(parseFloat);
      return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    }
    function lum(c) {
      function ch(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
      return 0.2126 * ch(c.r) + 0.7152 * ch(c.g) + 0.0722 * ch(c.b);
    }
    function blend(top, under) {
      var a = top.a; return { r: top.r * a + under.r * (1 - a), g: top.g * a + under.g * (1 - a), b: top.b * a + under.b * (1 - a), a: 1 };
    }
    function bgOf(el, slide) {
      // Walk up to the slide. Images, gradients or filters underneath mean we can't be sure.
      var layers = [], n = el, unsure = false;
      while (n && n.nodeType === 1) {
        var cs = getComputedStyle(n);
        if (cs.backgroundImage && cs.backgroundImage !== "none") unsure = true;
        var c = parse(cs.backgroundColor); if (c && c.a > 0) layers.push(c);
        if (n === slide) break;
        n = n.parentElement;
      }
      // Something positioned behind the text (an image, a shape) also makes it unsure.
      var r = el.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var stack = document.elementsFromPoint ? document.elementsFromPoint(cx, cy) : [];
      for (var i = 0; i < stack.length; i++) {
        var s = stack[i]; if (s === el || el.contains(s)) continue;
        if (!slide.contains(s) || s === slide) break;
        // SVG shapes report lowercase tag names (svg, polygon, path), so test the type.
        if (s.tagName === "IMG" || s.tagName === "CANVAS" || s.tagName === "VIDEO") { unsure = true; break; }
        // A filled SVG shape behind text changes its contrast; thin lines and the svg box itself don't.
        if (typeof SVGElement !== "undefined" && s instanceof SVGElement) {
          var tag = s.tagName.toLowerCase(), fill = getComputedStyle(s).fill;
          if (/^(polygon|path|rect|circle|ellipse|image)$/.test(tag) && fill && fill !== "none" && !/rgba\(.*,\s*0\)$/.test(fill)) { unsure = true; break; }
          continue;
        }
        if (!s.contains(el)) { var bc = parse(getComputedStyle(s).backgroundColor); if (bc && bc.a > 0) { unsure = true; break; } }
      }
      var base = { r: 255, g: 255, b: 255, a: 1 };
      for (var j = layers.length - 1; j >= 0; j--) base = blend(layers[j], base);
      return { color: base, unsure: unsure };
    }
    slides.forEach(function (sl) { sl.style.display = "none"; });
    slides.forEach(function (slide, k) {
      // Measure one slide at a time, alone at the top of the viewport, so hit-testing works.
      if (k > 0) slides[k - 1].style.display = "none";
      slide.style.display = ""; window.scrollTo(0, 0);
      var sr = slide.getBoundingClientRect();
      var res = { slide: k + 1, words: 0, issues: [] };
      var walker = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT, null);
      var seen = new Set(), node, boxes = [];
      while ((node = walker.nextNode())) {
        var txt = node.nodeValue.replace(/\s+/g, " ").trim(); if (!txt) continue;
        var el = node.parentElement; if (seen.has(el)) continue; seen.add(el);
        var cs = getComputedStyle(el);
        if (cs.visibility === "hidden" || cs.display === "none" || parseFloat(cs.opacity) === 0) continue;
        if (el.closest("[data-decor]")) continue; // purely decorative type, declared by the author
        var range = document.createRange(); range.selectNodeContents(el);
        var r = range.getBoundingClientRect(); if (!r.width || !r.height) continue;
        var size = parseFloat(cs.fontSize);
        var note = !!el.closest("[data-note]"); // small print: sources, footnotes, captions on the slide
        // Text trimmed to its cap height (text-box: trim-both cap alphabetic) sits in a box tighter than its font's line box;
        // the range rects still report the untrimmed font box, so stacked trimmed lines would read as overlapping. Use the element's own box.
        var trimmed = (cs.textBoxTrim || cs.getPropertyValue("text-box-trim") || "none") !== "none" && cs.display === "block";
        var eb = trimmed && el.getBoundingClientRect();
        var trects = trimmed ? [{ left: r.left, right: r.right, top: eb.top, bottom: eb.bottom, height: eb.height }] : Array.prototype.slice.call(range.getClientRects());
        if (!el.closest("[data-bleed]")) boxes.push({ el: el, rects: trects, label: txt.slice(0, 40) });
        var words = (el.innerText || txt).trim().split(/\s+/).filter(Boolean).length;
        res.words += node.parentElement === el ? txt.split(/\s+/).length : 0;
        var label = txt.slice(0, 40);
        if (size < 28) res.issues.push({ level: "error", rule: "size-floor", text: label, detail: "font-size " + size + "px, under the 28px floor" });
        else if (size < 36 && words > 3 && !note) res.issues.push({ level: "warn", rule: "body-size", text: label, detail: "font-size " + size + "px; body text reads best at 40px or more" });
        var L = r.left - sr.left, T = r.top - sr.top, R = sr.right - r.right, B = sr.bottom - r.bottom;
        var bleed = !!el.closest("[data-bleed]");
        if (bleed) { /* deliberate: cropped or continuing across slides */ }
        else if (L < -1 || T < -1 || R < -1 || B < -1) res.issues.push({ level: "error", rule: "clipped", text: label, detail: "text runs past the slide edge" });
        else if (Math.min(L, R, T, B) < EDGE - 1) res.issues.push({ level: "warn", rule: "edge", text: label, detail: "text within " + Math.round(Math.min(L, R, T, B)) + "px of the edge (keep 60px)" });
        if (k === 0 && !bleed && SAFE_X > 0 && (L < SAFE_X || R < SAFE_X)) res.issues.push({ level: "error", rule: "grid-crop", text: label, detail: "cover text outside the centre the profile grid keeps" });
        var p = el;
        while (p && p !== slide) {
          var pcs = getComputedStyle(p);
          if ((pcs.overflow !== "visible" || pcs.textOverflow === "ellipsis") && (p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1)) {
            res.issues.push({ level: "error", rule: "overflow", text: label, detail: "text overflows its box" }); break;
          }
          p = p.parentElement;
        }
        var fg = parse(cs.color);
        if (fg && !cs.backgroundClip.includes("text")) {
          var bg = bgOf(el, slide);
          var f = fg.a < 1 ? blend(fg, bg.color) : fg;
          var l1 = lum(f), l2 = lum(bg.color);
          var ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
          var need = size >= 60 || (size >= 46 && parseInt(cs.fontWeight, 10) >= 700) ? 3 : 4.5;
          if (bg.unsure) res.issues.push({ level: "look", rule: "contrast", text: label, detail: "text over an image, gradient or shape: check contrast by eye" });
          else if (ratio < need) res.issues.push({ level: "error", rule: "contrast", text: label, detail: "contrast " + ratio.toFixed(2) + ":1, needs " + need + ":1" });
        } else if (cs.backgroundClip.includes("text")) {
          res.issues.push({ level: "warn", rule: "gradient-text", text: label, detail: "gradient-filled text is a common AI tell" });
        }
      }
      // Text running into other text (a headline wrapping onto the line below it).
      for (var a = 0; a < boxes.length; a++) for (var b2 = a + 1; b2 < boxes.length; b2++) {
        var A = boxes[a], B2 = boxes[b2];
        if (A.el.contains(B2.el) || B2.el.contains(A.el)) continue;
        var hit = A.rects.some(function (r1) { return B2.rects.some(function (r2) {
          var ox = Math.min(r1.right, r2.right) - Math.max(r1.left, r2.left);
          var oy = Math.min(r1.bottom, r2.bottom) - Math.max(r1.top, r2.top);
          return ox > 2 && oy > Math.min(r1.height, r2.height) * 0.25;
        }); });
        if (hit) res.issues.push({ level: "error", rule: "text-overlap", text: A.label, detail: "overlaps \"" + B2.label + "\"" });
      }
      if (res.words > 60) res.issues.push({ level: "warn", rule: "words", detail: res.words + " words on one slide; most strong slides carry under 40" });
      out.slides.push(res);
    });
    slides.forEach(function (sl) { sl.style.display = ""; });
    if (document.fonts) {
      document.fonts.forEach(function (f) { out.fonts.push({ family: f.family.replace(/"/g, ""), weight: f.weight, style: f.style, status: f.status }); });
    }
    var used = new Set();
    // Only elements that actually show text count; an empty wrapper inherits the browser default.
    slides.forEach(function (s) { s.querySelectorAll("*").forEach(function (e) {
      var direct = Array.prototype.some.call(e.childNodes, function (c) { return c.nodeType === 3 && c.nodeValue.trim(); });
      if (direct) used.add(getComputedStyle(e).fontFamily.split(",")[0].replace(/["']/g, "").trim());
    }); });
    out.familiesUsed = Array.from(used);
    out.unloaded = out.familiesUsed.filter(function (fam) {
      return !out.fonts.some(function (f) { return f.family === fam && f.status === "loaded"; }) && !/^(serif|sans-serif|monospace|system-ui|inherit)$/.test(fam);
    });
    var pre = document.getElementById("carousel-check") || document.createElement("script");
    pre.type = "application/json"; pre.id = "carousel-check"; pre.textContent = JSON.stringify(out);
    document.body.appendChild(pre);
    document.documentElement.setAttribute("data-checked", "1");
  }
})();
