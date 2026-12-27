# Materials, icons and photos

A suggestion kit, not a sticker sheet. Nothing here is a finished asset to paste in: you make each piece fresh for the carousel, so two people's posts never share the same strip of tape or the same crop. Read this when a look or a brief calls for texture, cut paper, drawn marks, a big icon, or a photo.

## The rules that keep it from looking like a kit

- **One signature material per carousel.** Tape *or* torn paper *or* a big icon *or* halftone, carried across the slides. Two at most, and only when one is clearly the lead. Grain is the exception: it can sit under anything.
- **A new seed for every carousel.** The generator is seeded so you can redo a slide exactly, but a new carousel gets a new seed. Never reuse the example decks' seeds or positions.
- **Compose, then decorate.** Lay the slide out with type first. Add material where it does a job: holds a scrap down, marks the one word that matters, points at the next slide's idea, gives the cover a signature. If a piece does no job, cut it.
- **Vary placement and angle per slide.** Tape on a different corner, the scrap tilted the other way, the icon cropped off a different edge. Same material, a different hand each time.
- **Contrast still rules.** Text on a scrap or sticker must pass contrast against *that* colour. The checker marks text over shapes "look", so check it by eye on the PNG.

## The generator

`scripts/marks.mjs` prints SVG to paste into `slides.html` (place it in an absolutely positioned wrapper and rotate the wrapper).

```bash
node scripts/marks.mjs tape --seed 41 --color "#E9C46A" --w 220 --h 56
node scripts/marks.mjs scrap --seed 41 --color "#2F4BD8" --w 820 --h 480 --tear 10
node scripts/marks.mjs underline --seed 41 --color "#C8432B" --w 560 --stroke 9 --passes 1
node scripts/marks.mjs ring --seed 41 --color "#C8432B" --w 360 --h 180 --stroke 9
node scripts/marks.mjs arrow --seed 41 --color "#1E1B16" --w 220 --h 140 --stroke 7
node scripts/marks.mjs grain --freq 0.8 --opacity 0.04
node scripts/marks.mjs icon path/to/icon.svg --size 1000 --color "#E07A4F" --stroke 60
```

Leave out `--seed` and it picks one and prints it to stderr; note it in case you need to redo the slide. Everything is plain SVG, so the build embeds it and it prints in the PDF.

## Materials

| Material | Use it for | Ranges that look right | Avoid |
|---|---|---|---|
| **Grain** | Taking the digital flatness off a ground; under any look | `--opacity 0.03` to `0.06`. Above 0.07 it turns to mud | Grain so heavy body text gets fuzzy |
| **Torn scrap** | A headline that needs its own ground (Cut and Paste, zines, community posts) | Tilt 1 to 4 degrees; `--tear 6` to `14`; size it around the type with 60px+ inside | Text running past the scrap's edge; a scrap on every slide |
| **Tape** | Holding a scrap or photo down | 160 to 260px long, 44 to 64 high, 6 to 18 degrees, one or two per piece, on the scrap's edge | Tape floating on nothing |
| **Sticker** (CSS circle, pill or star) | One short aside: "not 21", "new", a price | 240 to 340px, rotated 6 to 15 degrees, 2 to 4 words, white on a deep colour | More than one per slide; stickers as decoration |
| **Ring / underline** | Marking the one word that matters | Stroke 7 to 10px; one pass, two at most; ring a word, not a line | Rings on every slide; underlining whole sentences |
| **Arrow** | Pointing at the next idea or into the swipe, when it's part of the brand's hand | Stroke 6 to 8; a loose curve | A stock "swipe →" label |
| **Halftone** | A loud data or cover slide; print feel | CSS `radial-gradient` dots 16 to 26px, masked so they fade away from text | Dots behind body text |
| **Gradient** | A ground in the brand's own colours | Two close hues (a warm orange to a deeper orange), long angle, grain on top | Purple-to-blue glow, neon, gradient text, a gradient on every slide |

Halftone, as CSS on a layer behind the type:

```css
.dots { position:absolute; inset:0;
  background: radial-gradient(circle, #B84A2A 36%, transparent 38%) 0 0 / 22px 22px;
  mask: linear-gradient(180deg, transparent 25%, #000 55%, #000 72%, transparent 82%); }
```

## Big icons (the signature-shape move)

One icon from an open pack, drawn huge (700 to 1200px), heavy-stroked, cropped off an edge, sitting behind or beside the type. It works like a brand drawing: a sprout for growth, footprints for habits, a moon for sleep. Use one icon per carousel, maybe repeated at different crops; never a row of small icons as bullets.

Pick a pack that fits the brand's line, and stick to it for the whole carousel:

| Pack (npm) | Licence | Style | Notes |
|---|---|---|---|
| `lucide-static` | ISC | stroke, 2,500+ | First choice: friendly, round joins |
| `@tabler/icons` | MIT | stroke + filled, 5,700+ | Biggest range |
| `iconoir` | MIT | stroke, 1,300+ | Light, precise |
| `heroicons` | MIT | stroke + solid, 300+ | Small and very plain; tiny download |
| `@phosphor-icons/core` | MIT | six weights, fill-based | Pick a weight file; stroke can't be changed |
| `simple-icons` | CC0 (logos are trademarks) | brand logos | Only to name a real brand, at normal size, following its guidelines; never as a decorative crop |

None of these need credit inside the image. Note `package@version` and the icon name in `credits.md` so the slide can be rebuilt.

Getting one icon:

- With npm (works everywhere, including the claude.ai sandbox): `npm pack lucide-static` then `tar -xzf lucide-static-*.tgz package/icons/sprout.svg`. Browse names with `tar -tzf lucide-static-*.tgz | grep -i sprout`.
- With web access: `https://cdn.jsdelivr.net/npm/lucide-static@<version>/icons/<name>.svg`.

Then scale it with `marks.mjs icon`. The stroke is set in slide pixels: `--stroke 50` to `70` reads as a confident drawn line at 1000px. Raw icons scaled up without this get a stroke near 90px, which looks like a blob. Tone-on-tone (an icon one step lighter than a dark ground) makes texture; the accent colour makes a signature.

## Photos

The person's own photos are always first. Ask for them when the topic is about them, their product, their event, or their place. Only then look for openly licensed ones.

**Agents with web access, in this order:**

1. The person's own images.
2. Openverse (`api.openverse.org/v1/images/?q=...&license=cc0,pdm,by`). No key needed, but anonymous use allows only about 10 searches a day, so search once with good terms. Filter to `cc0,pdm,by` only: its "commercial" filter still returns no-derivatives images, and text over a crop is a derivative. Add `by-sa` only if the person is fine sharing the slide under the same licence.
3. Wikimedia Commons, for places, people in the news, history, science. Read `LicenseShortName` and `Artist` from the file's `imageinfo`; if search answers `cirrussearch-too-busy-error`, wait and retry once.
4. Unsplash or Pexels only if the person already has their own API key set (`UNSPLASH_ACCESS_KEY`, `PEXELS_API_KEY`). Don't ask people to sign up for one. With Unsplash, call the photo's `download_location` when you use it and credit "Photo by <name> on Unsplash".
5. No suitable photo: design without one, or, if the slide needs a scene no library has and the person is happy with a generated image, write the prompt for them (`references/image-prompts.md`). A big icon, type and colour beat a weak stock photo.

**The claude.ai sandbox** can't reach photo sites. Use the person's uploads, icons via `npm pack`, and type. Tell them they can upload a photo if the post needs one.

**Record every image** in `credits.md` in the deck folder: source, page URL, file URL, title, creator and creator URL, licence and version, licence URL, the attribution text as given, whether you cropped or edited it, and the date. If you can't establish the licence, don't use the image.

**Credit in the post:**

- CC BY and BY-SA: title, creator, licence and source on the last slide or in the caption, plus "cropped" or "edited" if you changed it. Instagram captions can't link, so the URLs stay in `credits.md`.
- Unsplash: always credit, as above.
- Pexels: credit when you can.
- CC0, public domain, the person's own images, icons: no credit needed.

## Before handing over

- One lead material, used with intent, placed differently on each slide.
- Every text-on-shape pair checked by eye on the PNG.
- `credits.md` lists every image and icon; required credits are on the slide or in the caption.
