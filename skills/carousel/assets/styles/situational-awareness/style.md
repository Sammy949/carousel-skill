# Look 7: Situational Awareness

A news wire. A real photo on top, a hard fade to black, and a block of condensed caps that fills the width line by line, alternating signal yellow and white. Built for "what happened", "what changed" and "what the study found": one complete story per slide, each one readable on its own.

Example: `example/slides.html` shows the grammar on one topic; never reuse its layouts or copy as-is. Previews: `preview-cover.png`, `preview-inside.png`. Photos in the example are CC0 (`example/credits.md`).

## Type

- Headline block: **Antonio** weight 700, uppercase. Every line is its own block, set **flush to both margins** by giving each line its own size: a short line gets bigger type, a long one smaller. Typical range 60 to 240px; the key line is the biggest.
- Size each line to fill the measure. Set a size, render, read the line's width, and scale: `new size = size x measure / width`, rounded down. Check by eye that the right edges line up.
- Trim each line to its cap height and set the gap in pixels: `.block span { display: block; white-space: nowrap; text-box: trim-both cap alphabetic }` with `span + span { margin-top: 22px }`. Lines of different sizes then sit an even 22px apart. Leave about 34px between the block and anything under it, so descenders (commas, the tail of a Q) stay clear.
- Small print: **Allo** 28px for the source line (`data-note`), Allo 28px weight 500 with 0.34em tracking, uppercase, for the wordmark.
- Scale: one block of fitted Antonio lines, then 28px. Nothing in between.

## Palette

- Default: black `#0A0A0A`, white `#FFFFFF`, signal yellow `#FFD60A`, source grey `#B9B9B4` (10.1:1 on black; yellow is 14:1).
- Yellow and white alternate by line. The yellow line carries the fact (the number, the verb, the outcome); white carries the setup. Never two yellow lines in a row.
- Brand accent: it replaces the yellow. It must be light enough to read on black at 3:1 or more (most saturated light colours pass; navy, forest and burgundy don't, so use a light tint of them).

## Layout grammar

- 64px side margins. The photo fills the top 40 to 58% edge to edge, then fades to black over about 200px. The text never sits on the photo itself, only on the black or the last of the fade.
- Everything below the photo sits in one bottom-anchored column: the headline block, the source line, the wordmark. It grows upward, so a long headline eats photo, never the margin.
- The wordmark lockup is the foot of every slide: a 3px accent rule, the handle or name in wide-tracked caps, another rule. The brand's own mark can sit in the middle. This is the series device, so it repeats (it's a wire service's masthead, not a page counter).
- A slide without a photo keeps the same block and foot. The empty top takes one big thing: a numeral, a short kicker label, a chart.

## Signature move

The fitted, two-colour caps block over a real photo, with the ruled wordmark under it. Every slide is a headline a reader could screenshot and send on its own.

## Fixed and free

- **Fixed for this look:** black ground, real photo on top fading to black, Antonio caps lines sized to fill the measure, alternating accent and white, the ruled wordmark at the foot, a source line on every slide that states a fact.
- **Changes every carousel:** the photos and how much of the slide they take, how many lines and which one is the hero, slides with no photo and what fills their top, whether the cover is a single story or a roundup ("This week in ...").
- **The brand kit always wins.** Their accent, fonts, logo and references override this look's defaults. The look is the starting grammar, not the finished design.

## Photos

The look depends on a strong photo, which makes it the easiest look to get wrong.

- Use the person's own photos first, then openly licensed ones, found and credited as `references/materials.md` says. Wikimedia Commons is good for places, buildings and people in the news.
- **Never generate a photo of a real person**, and never generate a scene and present it as something that happened. The accounts this look comes from do exactly that, and on news it is misinformation. A generated, clearly illustrative image with no real people in it is fine if the person asks for one.
- No suitable photo: run the slide without one. A huge numeral or a short kicker over black is better than a stock photo that doesn't match the story.

## Compositions

Compose each slide from the content; never copy the example's layout. Two carousels in this look should feel like the same studio, not the same post.

Cover, pick one or invent from these:
- One story: photo top, a three-line block with the claim in the yellow line (the example).
- A roundup: "What changed this week in <topic>", the yellow line on "this week", a photo that stands for the topic, not one story.
- A question as the block ("Does a habit really take 21 days?"), the answer kept for slide 2.

Inside:
- One fact per slide: photo, block, source.
- The number as the picture: no photo, a 600px+ numeral in the accent across the top, the block saying what it counts.
- Two photos side by side for a before and after, the block under both.
- A short quote, set as the block in quotation marks, with who said it and when in the source line.
- Closing: an action, set in the same block, so the series ends on its own voice.

## Best for

News and roundups in any field (tech, AI, health, money, a local scene), study findings, "what changed", announcements, myth vs fact.

## Avoid in this look

- Generated photos of real people or of events. See Photos.
- A "SWIPE LEFT" button on the cover. The series device is the wordmark, not a swipe cue.
- Lines left at their natural width. If the block's right edge is ragged, it's not this look.
- Clickbait the slides don't back up. Every number and claim has a source line, or it isn't on a slide.
- More than five lines in a block. Split the story or cut words.
- Text on the busy part of the photo.
