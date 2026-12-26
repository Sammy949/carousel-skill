# Look 1: Paper Editorial

A quiet magazine spread: calm, literate, considered. The serif does the talking; space does the rest.

Example: `example/slides.html` (render it to see it). Previews: `preview-cover.png`, `preview-inside.png`.

## Type

- Display and body: **Literata**, weight 400. Headlines 104 to 124px, line-height 1.02 to 1.05, tracking -0.02em. Body 40 to 44px, line-height 1.35.
- Emphasis: Literata *italic* in the accent colour, on the phrase that carries the point. The italic is part of this look's voice, so it can appear on most slides, but only once per slide.
- Numbers: Literata italic at 220 to 300px in the accent.
- Metadata: **Allo** 30px, uppercase, tracking 0.08em, in a muted ink. Source lines: Allo 28px with `data-note`.
- Scale: 300 / 124 / 104 / 44 / 30 / 28.

## Palette

- Default: paper `#F1ECE2`, ink `#1F2A24` (green-black), accent `#A4552F` (rust, 4.55:1 on the paper, so it works at body size). Muted ink `#5D6660`.
- One dark slide per carousel inverts it: ground `#1F2A24`, text `#F1ECE2`, accent lifted to `#E7A27E`, muted `#B9BFB9`.
- Brand accent: it replaces the rust everywhere. Check it against the paper: under 4.5:1, keep it to headline italics and big numerals and deepen it for anything smaller. If their brand has its own ground, use it instead of the paper.

## Layout grammar

- Padding 96px top and bottom, 92px sides. Three rows: metadata bar, content, foot.
- Metadata bar on every slide: series name left, a content label right ("The finding", "The spread"). Not a page counter.
- The headline anchors bottom-left on statement slides; numbers sit centre-left. Left-aligned throughout, never centred.
- A 2px ink rule separates headline from subline on the cover and the closing slide.

## Signature move

The italic accent phrase plus the rule: a serif statement with one italic, coloured turn, sitting on a thin rule, with calm metadata above. If the person has photographs, alternate full-bleed photo slides with paper slides and keep the metadata bar on both.

## Templates

- **Cover**: metadata bar, headline bottom-left with the italic turn, rule, one subline (36px, two lines at most).
- **Statement**: the dark slide. Headline centred vertically, second sentence in italic accent.
- **Number**: giant italic numeral, one sentence under it, source in the foot.
- **List / steps**: two or three columns of italic numerals with a short line under each (the "18 / 254" slide), or one numbered point per slide.
- **Quote**: Literata 72 to 88px roman, the speaker's real name in Allo metadata style below.
- **Closing**: headline with italic turn, rule, one action line, handle in the metadata bar.

## Best for

Essays, reflections, founder stories, culture, food and hospitality, explainers that need trust.

## Avoid in this look

- A second accent colour, or the accent on metadata.
- Centred stacks. This look is left-aligned.
- Swapping Literata for a sans headline: then it is a different look.
- The cream-plus-amber cliché: keep the ground's green-black ink and rust as a set, or replace both with the brand's.
