# Authoring slides.html

One HTML file holds the whole carousel. You write normal HTML and CSS; the build adds the runtime (viewer, export, check, print) and embeds fonts and local images, so the result is one self-contained file.

## The contract

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Sleep consistency</title>          <!-- becomes the file names: sleep-consistency-01.png -->
<style>
  /* Your design. Everything sized in px at the real slide size. */
  .slide { background: #f6f4ef; color: #171512; font-family: "Allo", sans-serif; padding: 96px; }
</style>
</head>
<body>
<main class="carousel" data-size="1080x1350">
  <section class="slide">...</section>
  <section class="slide">...</section>
</main>
</body>
</html>
```

- `main.carousel` with `data-size="WxH"`: `1080x1350` (4:5, default), `1080x1440` (3:4, matches the grid), `1080x1080`, `1080x1920` (story).
- Each `section.slide` is one image, exactly W by H, `overflow: hidden`. Anything outside it is cut off, which is what Instagram does too.
- Size everything in `px` at the real size. Don't use `vw`/`vh`: the viewer scales slides with a transform, and viewport units would break it.
- Fonts: name a bundled family (see `assets/fonts/README.md`) and the build embeds only the families you use. For the person's own fonts, write a normal `@font-face` with a relative `url("fonts/Brand.woff2")`; the build embeds it.
- Images: `<img src="images/photo.jpg">` with a path relative to the deck folder; the build embeds it. Remote URLs are not embedded and may not load in the renderer; download the file into the deck folder first.
- No scripts are needed. Don't add animation: these are stills.

Two optional attributes tell the checker something is deliberate:

- `data-bleed` on an element whose text is meant to run off the edge (a giant word cropped on purpose, a line continuing onto the next slide). The checker then skips its edge and clipping checks, so use it only where the crop is intended, and look at those slides yourself.
- `data-note` on small print: a source line, a footnote, a photo credit. It may be 28px or more instead of 40px. Keep it short.
- `data-decor` on purely decorative type (a huge outlined numeral used as texture). The checker skips its size and contrast checks. Don't use it to hide real copy.

A note on the edge warning: it measures the text's line box, not the visible letters, so a giant numeral with generous line-height can be flagged while its ink sits well clear. Look at it; if it's clear, leave it.

## Building a slide

Use CSS grid or absolute positioning inside the slide. Grid is easier to keep aligned:

```css
.slide { display: grid; grid-template-rows: auto 1fr auto; padding: 96px 88px; }
```

Set a type scale for the carousel once and use it everywhere: for example 168 / 112 / 72 / 48 / 40 px. Decide line-height per size (display around 0.95 to 1.05, body around 1.3), and tighten tracking on big display type slightly (`letter-spacing: -0.02em`), never on body.

Allo has a roundness axis. Set it once per carousel: `font-variation-settings: "ROND" 60;` (0 is crisp, 100 fully round; it shows mostly at headline sizes).

Keep a consistent system across slides (margins, type scale, colours, where the headline sits) and break it on purpose for emphasis: one full-bleed slide, one giant number, one slide that inverts the colours. A carousel where every slide is the same box with different words is the template look.

## Patterns that look designed

- **Type as the image.** A headline set huge, cropped by the slide edge on purpose (`data-bleed`), with the body small and calm beside it.
- **The giant number.** For a real statistic: the number at 300 to 500px, the claim in one line, the source small but readable (28px or more).
- **Real diagrams.** Draw charts, timelines and comparisons as inline SVG with real data. Simple, labelled directly, no legend if you can avoid one.
- **Illustrating a finding without its data.** If you have the result but not the numbers, you may draw its shape (two lines diverging, one bar clearly taller), labelled plainly on the slide as an illustration, never with invented axis values. When the real numbers are available, plot them instead.
- **Annotation.** A hand-drawn circle, underline or arrow (an SVG path with a slightly irregular stroke) marking the one thing that matters. This can become a brand's signature.
- **Two columns that line up.** Before and after, myth and reality: identical structure on both sides so only the content differs.
- **Photo with a quiet text panel.** The person's own photo full-bleed, text on a solid area or a gentle scrim only where the text sits.

## Continuation across slides

Instagram shows slides side by side as the reader swipes, so an element that crosses from one slide into the next pulls people forward better than any "swipe" label.

Place the element on both slides, offset by the slide width:

```html
<section class="slide"> ... <svg class="ribbon" style="left: 640px" data-bleed>...</svg></section>
<section class="slide"> ... <svg class="ribbon" style="left: -440px" data-bleed>...</svg></section>
```

Both copies are the same drawing; the second sits exactly W pixels further left (640 - 1080 = -440), so the halves meet at the seam. Use it once or twice per carousel, not on every slide, and keep text clear of the seam.

## Images

- Prefer the person's own photos, screenshots, and products. They are the most convincing thing you can show.
- Drawn shapes, diagrams and type usually beat stock imagery. Avoid glossy 3D blobs, generic isometric scenes, and rows of small icons matched to keywords as bullets: they are AI tells. One icon drawn huge as the carousel's signature shape is different, and good: see `references/materials.md`.
- For texture, cut paper, tape, drawn marks, and openly licensed photos (where to find them, which licences to accept, how to credit), follow `references/materials.md`.
- Don't generate images of real people or fake product screenshots. A clearly illustrative image is fine if the person wants one: write its prompt and place the result as `references/image-prompts.md` says.
- Screenshots: crop to what matters, show at a size where the text is readable, and never put a fake browser or app window around them.

## Logo and handle

Sign the cover or the last slide (or neither), small and consistent, not stamped on every slide. Use the logo file from the brand kit; never redraw a logo.

## Editing

When asked to change one slide, edit only that `section`, then `node scripts/render.mjs <deck> --only N`. When changing the system (colours, type), change the CSS at the top so every slide follows.
