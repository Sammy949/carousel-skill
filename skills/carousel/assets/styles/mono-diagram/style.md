# Look 4: Mono Diagram

A whiteboard in the dark: minimal, intellectual, instantly recognisable. The idea is drawn as geometry and the words stay small and low.

Example: `example/slides.html` shows the grammar on one topic; never reuse its layouts or copy as-is. Previews: `preview-cover.png`, `preview-inside.png`.

## Type

- One family: **Martian Mono**. Captions 40px, line-height 1.4, tracking -0.01em. The cover headline 72px weight 500, tracking -0.03em.
- Figure labels: Martian Mono 28px muted, top-left ("fig. 2 / automaticity"), with `data-note`. Labels inside diagrams: 30px.
- Martian Mono runs wide: about 28 characters fit a 888px line at 40px. Write captions as two or three short lines and break them by hand with `<br>`.
- Scale: 72 / 40 / 30 / 28.

## Palette

- Default: black `#0B0B0A`, chalk `#F2F1EC`, muted `#8B8A84` (5.7:1), one accent lime `#C6F432` (15:1).
- The accent marks one point per slide: a dot on the curve, the word that changes. Never a fill behind text.
- Brand accent: it replaces the lime. On black almost any light, saturated colour passes; dark brand colours do not, so use a lighter tint of them.

## Layout grammar

- Padding 96px. The diagram sits centred in the upper two thirds with vast space around it; the caption sits bottom-left.
- Every stroke is 3px, square and unadorned. Arrowheads are two short strokes. Dashed lines (4 12) for reference lines.
- Each slide advances the diagram by one step: the same axis, curve or loop gains one new mark.
- A diagram that shows a shape, not data, says "sketch" in its figure label.

## Signature move

The concept drawn as geometry, building up across the swipe, with one lime point per slide.

## Fixed and free

- **Fixed for this look:** black ground, 3px chalk strokes, one accent point per slide, Martian Mono captions low on the slide, figure labels, vast negative space.
- **Changes every carousel:** the primitive the idea is drawn with (loop, curve, staircase, nodes, nested boxes, a split line), where the diagram sits, how it builds across slides, where the caption sits.
- **The brand kit always wins.** Their accent, fonts, Allo roundness, logo and references override this look's defaults. The look is the starting grammar, not the finished design.

## Compositions

Compose each slide from the content; never copy the example's layout. Two carousels in this look should feel like the same studio, not the same post.

Cover, pick one or invent from these:
- A figure posing the question (an arrow from the claimed number to a "?"), headline under it (the example).
- One huge primitive (a circle, a single line) bleeding off an edge, with the claim set at 72px in the empty space.
- The finished diagram shown faint, with one part lit in the accent and the question beneath.

Inside:
- A loop or cycle with the accent dot on the step being discussed.
- A curve over an axis with a dashed reference line to the key point.
- A staircase or sequence of nodes, labelled in small mono.
- Two diagrams side by side (wrong way, right way) sharing one baseline.
- Nested shapes (boxes in boxes, circles in circles) for parts of a whole.
- A diagram that breaks: a gap, a cut line or a missed step marked with an accent ring.
- Closing: the full diagram with one action in the caption.

## Best for

Frameworks, mental models, processes, tech and AI topics, thought leadership.

## Avoid in this look

- Filled shapes, gradients, glows, grid backgrounds.
- Long captions: three lines is the ceiling.
- Icons. Draw the idea with lines or leave it out.
- Neon on everything: one accent, one place per slide.
