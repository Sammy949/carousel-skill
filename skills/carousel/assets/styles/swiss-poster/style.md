# Look 2: Swiss Poster

Loud, clear, confident. One word or one number per slide, as large as the slide allows, against flat colour. The swipe reads like a row of posters.

Example: `example/slides.html` shows the grammar on one topic; never reuse its layouts or copy as-is. Previews: `preview-cover.png`, `preview-inside.png`.

## Type

- One family: **Allo** with `font-variation-settings: "ROND" 0` (crisp corners).
- Hero word or number: weight 900, 430 to 560px, line-height 0.8. Tracking: about -0.06em for lowercase words, but loosen to -0.025 to -0.035em for letters that collide ("li", "254"). Check the rendered PNG zoomed in: letters may nearly touch, never overlap.
- Headlines: 800, 92 to 132px, line-height 0.98, tracking -0.035em.
- Foot line: 600, 48px, line-height 1.15. Corner metadata: 400, 30px (add `data-note` when it runs past three words).
- Scale: 560 / 430 / 132 / 92 / 72 / 48 / 30.

## Palette

- Default: off-white `#F4F2EE`, black `#111111`, signal red `#D8311A`. Fields of flat colour, never gradients.
- Red carries **white** text (`#FFFFFF` on `#D8311A` is 4.8:1). The original `#E2351B` only reached 4.4:1, so it was deepened. Off-white on the red is 4.3:1: fine for giant words, not for body.
- Rotate the ground per slide: off-white, black, red. Red numerals on black are large-text only (3.9:1).
- Brand accent: it replaces the red. If white on it is under 4.5:1, deepen it until it passes. If it is a light colour (yellow, lime), put black text on it instead and use it as the field, not as small text.

## Layout grammar

- 72px margins. Metadata in the corners: topic top-left, a content label top-right ("Typical", "The range"). Optional source bottom-left.
- The hero word bleeds off the bottom or sits huge top-left (`data-bleed` on purpose). Copy sits on the opposite edge.
- A solid colour field (the bottom 40% on the cover) or a solid CTA block bottom-left on the closing slide.

## Signature move

One word as large as the slide allows against one flat colour, cropped by the edge. The cover's word ("wait.") should be one beat of the story, not a label.

## Fixed and free

- **Fixed for this look:** one crisp Allo, off-white, black and one signal colour as flat fields, one hero per slide set as large as it fits, corner metadata, 72px margins.
- **Changes every carousel:** the hero words themselves, which edge crops them, how the colour fields divide each slide, ground rotation order, where the copy sits against the hero.
- **The brand kit always wins.** Their accent, fonts, Allo roundness, logo and references override this look's defaults. The look is the starting grammar, not the finished design.

## Compositions

Compose each slide from the content; never copy the example's layout. Two carousels in this look should feel like the same studio, not the same post.

Cover, pick one or invent from these:
- Headline top, a colour field across the lower part with a giant lowercase word cropped by the bottom edge (the example).
- One word set vertically up the left edge, rotated 90 degrees, cropped top and bottom; the claim set small in the opposite corner.
- A number filling the whole slide, bleeding off two edges, with the claim in one corner.
- A split grid: the slide divided into two or four flat colour cells, the claim spread across them one word per cell.

Inside:
- Giant numeral on a black or colour ground with a two-line foot saying what it counts.
- Giant word top-left, claim in heavy type lower down.
- A word broken across lines on purpose ("hab- / its"), filling the frame.
- Half-and-half field: colour top or left, ground bottom or right, the hero crossing the boundary.
- A short list on a strict grid: 2 to 4 items at 72px, numbered as large type.
- Closing: black ground, headline top, a solid CTA block in the signal colour.

## Best for

Announcements, launches, events, manifestos, hot takes, any post with one sharp claim per slide.

## Avoid in this look

- More than one hero per slide. Two big things cancel out.
- Paragraphs. Anything longer than two lines belongs in another look or in the caption.
- Rounded corners, shadows, icons.
- Uniform tracking on every giant word: tune it per word and check the joins.
