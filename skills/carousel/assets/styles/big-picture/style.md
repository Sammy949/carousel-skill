# Look 8: Big Picture

A film poster for an idea. One cinematic image per slide sinks into a near-black ground, and a quiet serif headline sits in the dark above or below it. The image carries the drama; the type stays calm and small in number. Made for big ideas, predictions, essays and launches that want to feel important without shouting.

Example: `example/slides.html` shows the grammar on one topic; never reuse its layouts or copy as-is. Previews: `preview-cover.png`, `preview-inside.png`. The example's image is a public-domain NASA photo (`example/credits.md`); `example/prompts.md` shows the prompts you'd hand over for a generated version of the same deck.

## Images

This look lives or dies on its images, and they usually have to be generated: follow `references/image-prompts.md` for writing the prompts, handing them over and placing the results. Real photos work just as well when they're dark, cinematic and have an empty zone for the type (night, long exposure, space, macro, landscape at dusk): look for those first in the person's own photos and openly licensed sources (`references/materials.md`).

- One to three images per carousel, re-cropped across slides. A new image on every slide reads as a mood board, not a series.
- Every image has a dark, empty zone where the type goes. Ask for it in the prompt; crop for it in the layout.
- No real people, no events presented as real, no logos or text in the image.

## Type

- Headline: **Literata** weight 400, `font-variation-settings: "opsz" 72`, tracking -0.02em, line-height 1.02. Cover 128 to 140px, centred, in Title Case. Inside 96 to 108px, left-aligned, in sentence case.
- Subline and body: **Allo** 42 to 46px, weight 400, line-height 1.25 to 1.32. Body text sits in a slightly dimmer ink.
- Series name: Literata 42px, bottom-left. Handle or logo: Allo 700, 32px, bottom-right. Both on the cover and the last slide; the series name alone inside.
- Kicker on inside slides: Allo 600, 32px, uppercase, tracking 0.14em, in the accent.
- Scale: 136 / 104 / 46 / 42 / 32 / 28.

## Palette

- Default: near-black `#070707`, warm white `#F7F4EE` (18:1), body ink `#D9D5CD` (13.8:1), source grey `#A9A59D` (8.2:1), accent amber `#E9A55C` (9.6:1).
- The image supplies the colour. The accent appears once per slide at most, in a kicker or a key word, and should come from the image's own light.
- Brand accent: it replaces the amber. Ask for the brand colour in the prompt's palette sentence so the light in the image and the type agree.

## Layout grammar

- 96px side margins for headlines and body; 72px for the series name and handle in the corners.
- The image runs full width and meets the ground through a gradient over 200 to 300px. It never stops at a hard edge, and it never fills the whole slide behind the text.
- Type sits only on the black or on the darkest part of the fade. A soft scrim at the bottom edge keeps the corner labels readable over bright detail.
- The image moves between slides: bottom on the cover, a band under the text inside, the top on the last slide. Same image, different crop.

## Signature move

A cinematic image sinking into black, a calm serif headline in the dark, a series name in the corner. Quiet type against a loud picture.

## Fixed and free

- **Fixed for this look:** near-black ground, one to three cinematic images that fade into it, Literata headlines, Allo body, the series name bottom-left, type only in the dark.
- **Changes every carousel:** the images and their crops, where the image sits on each slide, whether a slide has an image at all, the cover's alignment (centred or left), the accent.
- **The brand kit always wins.** Their accent, fonts, logo and references override this look's defaults. The look is the starting grammar, not the finished design.

## Compositions

Compose each slide from the content; never copy the example's layout. Two carousels in this look should feel like the same studio, not the same post.

Cover, pick one or invent from these:
- Headline centred in the dark top, a short subline, the image filling the lower half (the example).
- Image across the top, the headline low and left-aligned in the black below, like a book jacket.
- A single small headline in the middle of a large dark field, the image only as light at one edge.

Inside:
- Text leads on black (kicker, headline, a short paragraph, the source), the image returns as a band at the bottom.
- One idea per slide in a numbered series ("Idea 3"), each with its own crop of the shared image.
- A quote in Literata at 72 to 80px with the speaker in Allo below, no image.
- Closing: the image at the top fading down, the headline and one action in the dark beneath.

## Best for

Big ideas and predictions, essays, manifestos, launches, annual letters, research summaries that want weight.

## Avoid in this look

- Generated images of real people or events, or with text in them. See `references/image-prompts.md`.
- Type over the bright part of the image. Move the crop, not the type.
- A different image on every slide.
- Heavy or bold serif headlines; the calm comes from the regular weight.
- Glow effects in CSS. The light comes from the image only.
