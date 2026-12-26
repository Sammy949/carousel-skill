# Look 2: Swiss Poster

Loud, clear, confident. One word or one number per slide, as large as the slide allows, against flat colour. The swipe reads like a row of posters.

Example: `example/slides.html`. Previews: `preview-cover.png`, `preview-inside.png`.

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

## Templates

- **Cover**: headline top-left, red field below, a giant lowercase word bleeding off the bottom.
- **Statement**: giant word top, two-line claim lower down, source in the corner.
- **Number**: inverted (black) or red ground, giant numeral, foot line with what it counts.
- **List / steps**: one item per slide, its number as the hero, or a grid of 2 to 4 short items set at 72px on one slide.
- **Quote**: the quote at 92 to 110px weight 800, attribution in corner metadata.
- **Closing**: black ground, headline top, red CTA block bottom-left with the action, handle top-right.

## Best for

Announcements, launches, events, manifestos, hot takes, any post with one sharp claim per slide.

## Avoid in this look

- More than one hero per slide. Two big things cancel out.
- Paragraphs. Anything longer than two lines belongs in another look or in the caption.
- Rounded corners, shadows, icons.
- Uniform tracking on every giant word: tune it per word and check the joins.
