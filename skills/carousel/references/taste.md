# Taste: what makes a carousel read as designed

Principles drawn from studying several hundred carousels, posters and social systems, the strong ones and the rejected ones. `design-law.md` lists what to avoid in detail; this file says what the good ones do. Read it with the look's `style.md` when designing.

## Compose fresh every time

A look (`assets/styles/<slug>/style.md`) is a grammar: type, palette logic, a signature move and margins. It is not a layout to refill. Compose every carousel from the look's grammar and the content's structure: a ranking, a set of steps and a story want different slides even in the same look. Two carousels in the same look should feel like the same studio, not the same post. Never reuse an example deck's layout or copy.

The person's brand kit (accent, fonts, Allo roundness, logo, references) overrides the look's defaults every time.

## Principles

1. **One idea per slide, one hero per idea.** Each slide answers one question with one dominant element: a number, a word, a photo or a diagram. If a slide needs two heroes, split it.
2. **Hierarchy by scale, not decoration.** Two or three sizes with big jumps between them: a giant word or numeral, a readable line, small metadata. Shadows, glows and gradients never do hierarchy work.
3. **Lock the frame, vary the content.** Fixed margins, a fixed place for metadata and the handle, the same type scale. Inside that frame, every slide's composition comes from its content. This is what makes ten slides read as one object without looking like one slide repeated.
4. **Two typefaces at most, often one.** A serif plus a sans, or one family across weights. Mono only for numbers and data.
5. **A small palette with one accent.** A ground, an ink and one accent, used sparingly and with meaning (the key number, the one word that turns). Colour encodes, it doesn't decorate.
6. **Real material beats rendered effects.** Real photographs, real screenshots, real data, paper, tape, scans. No glass, no 3D blobs, no glow.
7. **Something travels across the swipe.** A curve, a shape, a sentence split over two slides, a mark that moves corner to corner, a diagram that grows one step per slide. Continuity is the reason to swipe.
8. **The cover is a claim or a question, never a label.** "A habit takes longer than 21 days." beats "Habit facts". The following slides resolve it.
9. **Narrative order over list order.** Claim, evidence, context, what to do. Or a countdown, or a story's beats. The last slide is a real action, set calmly.
10. **Numbers are display type.** A statistic set as large as a headline, always with what it counts and its source.
11. **Generous margins and empty space.** Even loud slides keep a clear outer margin and leave whole regions empty.
12. **Type and image interact.** Type sits behind a subject, runs off an edge or is crossed by a shape. Never text dropped on a photo in a box.
13. **Metadata as texture.** A small series name, a content label ("The finding"), a date, a figure number. It adds an editorial feel. It is not a page counter.
14. **One signature device, repeated.** A sun disc, a sticker, an italic turn, a cropped word. Recognition comes from one owned mark used in varied places, not many effects.
15. **Restraint for "tech" topics.** AI, finance and science posts that work borrow from print and science publishing, not the purple-gradient tech look.

## Line breaks and fit (owner's corrections)

- **No stray words.** Never leave one word or a lone number alone on a line ("...automatic. Not / 21."). Break lines on purpose: "...automatic. / Not 21." Use `<br>` where the thought breaks and `&nbsp;` between the last two words of a headline. Check every line ending on the PNG.
- **A subline that runs to three lines is too big.** Drop its size until it sits on two lines, or cut words.
- **Condensed display caps need air.** Stacked caps in a condensed face (Antonio) need leading around 0.98, not 0.86. Tight leading on caps makes the lines touch.
- **Warm reds carry white text.** Terracotta, tomato, brick and signal red take white text better than black. Deepen the shade until white passes 4.5:1 (`#C8432B` with white is 4.9:1; `#D8311A` is 4.8:1). Bright orange is the exception: measure it, it usually carries black.
- **Giant type needs tuned tracking.** Tight tracking on a 400px word makes letters collide ("li", "25"). Tune it per word and zoom in on the joins.

## Anti-patterns seen most in rejected carousels

- Purple or blue gradient grounds with a glow.
- Glass cards over a flat colour.
- 3D clay emoji and mascots.
- Stock photos of smiling people in suits with a brand-colour circle behind them.
- Three or more fonts on one slide.
- "Swipe →" labels and progress dots.
- A phone mockup as the whole design.
- Paragraphs of centred body text.
- Every slide a different layout with no shared frame (the opposite failure to every slide the same).
