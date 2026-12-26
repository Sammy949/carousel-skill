# Look 4: Mono Diagram

A whiteboard in the dark: minimal, intellectual, instantly recognisable. The idea is drawn as geometry and the words stay small and low.

Example: `example/slides.html`. Previews: `preview-cover.png`, `preview-inside.png`.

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

## Templates

- **Cover**: a figure that poses the question (a jump from the claimed number to a "?"), headline, one line with the accent.
- **Statement**: one primitive (circle, loop, step line), two-line caption.
- **Number**: the number placed on the diagram as a lime label, the caption says what it counts.
- **List / steps**: a staircase or a sequence of nodes, each labelled in 30px mono.
- **Quote**: the quote as a caption under a single drawn mark; name in the figure label.
- **Closing**: the full diagram, one action in the caption, handle top-right.

## Best for

Frameworks, mental models, processes, tech and AI topics, thought leadership.

## Avoid in this look

- Filled shapes, gradients, glows, grid backgrounds.
- Long captions: three lines is the ceiling.
- Icons. Draw the idea with lines or leave it out.
- Neon on everything: one accent, one place per slide.
