# Design law for carousel slides

These are the visual taste rules for carousel slides: HTML slides rendered to 1080x1350 PNGs for
Instagram, and the same pages exported as a PDF for LinkedIn (every page the same size, same rules).
They exist because AI-made carousels share a recognisable look, and readers scroll past that look
without reading it.

How to use this file:

1. Read it once per carousel, before designing.
2. Pull the rules that matter for this post into a short checklist (ten to fifteen lines is plenty).
   Most posts touch type, colour, legibility, slide chrome and the signature.
3. Design and render.
4. Walk the "Final review" at the end against the rendered PNGs, not the HTML. Fix what fails and
   render again.

The user's direction wins. If they ask for a gradient, a cream background, progress dots or a swipe
arrow, do that. Everything here is a default for when nobody has said otherwise. Their brand kit
(fonts, colours, logo) also beats the defaults below, even when it matches a pattern this file
calls a tell (a warm ground with a terracotta accent, say): use it with conviction rather than
watering it down, and don't lecture them about it.

## Contents

1. The core idea
2. The AI carousel template
3. Slide chrome: progress, numbers, swipe cues
4. Type and fonts
5. Colour
6. Light, glow and texture
7. Boxes, labels and decoration
8. Icons, images and illustration
9. Layout and composition
10. Legibility and the crop
11. Words on the slide
12. The signature
13. What premium looks like
14. Field notes
15. Final review

## 1. The core idea

**A cluster of tells is the problem, not one.** Any single item below can appear in good work. What
reads as machine-made is several of them together: Inter, plus a generic "PRO TIP" pill, plus a purple
gradient, plus a progress bar, plus an emoji list. When you spot two or three tells on one slide,
treat the whole slide as suspect and recompose it.

**Dodging the list is still slop.** You can avoid every tell here and still ship a dull carousel,
because nothing was decided. Swapping one trendy font for another, recolouring the same layout, or
deleting every icon to be safe invents nothing. Design is a point of view about who this post is for
and why it should look this way. This file can make work less wrong. Only a decision makes it good.

**Cohesion is the whole game.** The most common failure is not a tell, it is incoherence:
individually fine parts (a nice font, a nice colour, a nice photo) that do not belong together. Pick
one world for the carousel and make every slide serve it: one palette, one type voice, one
signature. A technique that fights the rest of the set is worse than leaving it out. Using
everything makes noise; using nothing leaves a flat set that needed a signature. Pick the few moves
that fit this post and do them well.

## 2. The AI carousel template

This is the carousel equivalent of the cloned SaaS landing page. Every piece has its own entry
later; stacked together they are the loudest tell there is.

**The template.** On a slide: 8 to 10 slides, each holding one short aphorism set huge and centred,
all in Inter, an eyebrow pill above it, a "swipe" cue and progress dots below, the same margins on
every slide, a closing slide that says "Save this for later" or "Follow for more". Better: start
from the content. A ranking, a set of steps, a before/after, a myth and its correction, a story, a
data breakdown or a framework each want a different structure. Let the slide count follow what there
is to say, and vary the compositions inside one system.

**Identical margins, nothing ever breaks the grid.** On a slide: every slide is the same box of text
in the same place, so the set looks like one slide repeated. Better: keep one margin system, then
break it on purpose: a number that bleeds off the edge, an image that runs full bleed, a word that
crosses into the next slide. The system is the rule; the break is where the design is.

**The serif-italic accent word.** On a slide: a clean sans headline with one word swapped into an
italic serif "for taste". Better: if a word needs weight, give it emphasis inside the same voice
(weight, a tonal colour shift, scale). An italic serif word can work when the serif is the
carousel's real voice, not a garnish on one word per slide.

**Cream plus amber, and the emerald fallback.** On a slide: an oat-milk background with an amber or
terracotta accent, or deep emerald when the model wanted something "bold". Both are defaults.
Better: choose colour from the subject or the creator's brand (section 5).

**Warm cinematic glow and glossy 3D blobs.** On a slide: a warm light bloom behind the headline, or
shiny rendered spheres and squiggles floating around the text. Better: an image or object that
belongs to the subject, or no decoration at all (sections 6 and 8).

**Emoji bullets and keyword-matched icons.** On a slide: a list where each line starts with a
checkmark, rocket or lightbulb emoji, or a thin line icon picked because it matches a noun in the
line (a clock for "time", a target for "goals"). Better: let the list be type. Number it if order
matters. Use an image only when it shows something the words cannot.

## 3. Slide chrome: progress, numbers, swipe cues

**No progress dots by default.** On a slide: a row of dots or a progress bar at the bottom.
Instagram already draws its own dots, so yours are a second, redundant set. Better: leave them out.

**No page counter on every slide by default.** On a slide: "03/07" or "3 of 7" in a corner of every
slide. The app shows its own counter. Better: leave it out. Numbers appear when they belong to the
content: "Step 3", "#4" in a ranking, "Mistake 2 of 5". When they do, design them as real type,
often large, as part of the composition, not as a tiny tracked label.

**Arrows and "swipe" cues: designed, or not at all.** On a slide: a stock chevron in a grey circle,
a tiny "Swipe →" in the corner, the same arrow pasted on every slide. Better: create momentum with
the content (a sentence that carries on to the next slide, a question answered there, a list that
obviously continues) and with visual continuation (a shape, photo or line that runs off the edge and
lands on the next slide). An arrow is welcome when it's a designed part of the brand: drawn in the
set's own strokes, sized with conviction, for example a big brand-colour circle bleeding off the
cover's corner with a crisp arrow inside. One, on the cover, done well.

**Seams that carry.** On a slide: an element that crosses into the next slide but slices a word in
half, or only makes sense when both slides are side by side. Better: each slide still reads alone.
Cross the seam with shapes and images, keep text whole on one side of it, and line the two halves up
exactly at the shared edge.

**The handle or logo.** On a slide: a gradient app-icon tile with the name beside it in a geometric
font, stamped on every slide; or the handle flung to one corner with the headline in the opposite
one. Better: a plain mark or handle, small, in one consistent place that shares an axis with the
content, or only on the cover and the last slide.

## 4. Type and fonts

The skill ships a small font set in `assets/fonts/` (see `assets/fonts/README.md` for the list and
licences). Allo is the one sans: a variable family with a roundness axis. Next to it sit a few
serif, display and mono faces. Fonts load from those files, never from a CDN.

**Reflexive defaults.** On a slide: Inter, Poppins, Montserrat, Space Grotesk, Sora, Syne, Archivo,
DM Sans or Plus Jakarta carrying the identity; Fraunces with Work Sans; Cormorant, Playfair or a
Didone used because something should feel "premium". These are what a model reaches for, so they
read as unchosen. Better: use the bundled set, or the user's own brand fonts when they provide them.
Choose for the post, not by reputation: "the known good free font" is still a reflex.

**One family carries the identity.** On a slide: two display faces arguing, or a different pairing
on every slide. Better: one face does the talking across the whole carousel. Either one family
across weights and sizes, or one display face plus one quiet neutral for body. With Allo, decide the
roundness once for the post and hold it: the axis is a voice choice, not decoration that changes
slide to slide.

**The display face has character.** On a slide: a neutral grotesque at medium size carrying every
headline. Better: the headline face is set large and with conviction. Body text can be quiet; the
line people remember cannot rest on a face with no character.

**Mono only for real data.** On a slide: monospace for kickers, captions, handles and labels to look
technical. Better: mono for code, figures in a table, timestamps, file names. A figure with its unit ("2 months", "212 signups") counts as data. If it is
not data, it is not mono.

**One label costume everywhere.** On a slide: the same tiny letterspaced uppercase on the kicker,
the source line, the handle and the step number. Better: give different roles different treatments,
or cut the labels.

**Cramped display type.** On a slide: a big number or word with tracking pulled so tight the letters
nearly touch, a unit crushed against its figure. Better: big type needs air. The larger the type,
the more spacing decides whether it looks composed or squeezed.

**Stray words and lone numbers.** On a slide: a line that ends "...automatic. Not" with "21." alone below it, or a subline whose last word sits on its own line. Better: break lines where the thought breaks ("...automatic. / Not 21."), keep the last two words of a headline together, and drop a subline's size until it fits two lines.

**Condensed caps set solid.** On a slide: stacked uppercase in a condensed face at line-height 0.86, the lines nearly touching. Better: around 0.98. Condensed caps need more leading than you'd think.

**The multi-line headline with a dangling accent word.** On a slide: a headline wrapping into three
or four short rows, with the one coloured or italic word stranded alone on the last line. Better:
one or two lines, composed. If a word is emphasised, keep it inside the line it belongs to. Rewrite
the headline shorter before shrinking it.

**Gradient text.** On a slide: a headline word filled with a magenta-to-cyan or blue-to-purple
gradient. Better: solid ink. Emphasis comes from weight, scale or a tonal shift.

**Off-centre strike lines.** On a slide: a myth crossed out with a line that floats near the
baseline or the cap height. Better: run the line through the true middle of the lowercase letters,
measured against the x-height, and check it zoomed in.

## 5. Colour

**Purple and blue-to-purple.** On a slide: indigo, violet, or a soft blue-to-purple gradient as the
background or accent. It is the single most recognisable machine-made palette. Better: a palette
someone chose, from the subject, the creator's brand or a real reference.

**Cream and beige as the safe premium.** On a slide: bone, oat or beige behind dark serif type. It
is the new default "tasteful" choice. Better: a specific background for this creator. Dark, cool,
saturated or odd can all read more considered.

**The slop gray.** On a slide: the UI-kit light gray (around #f3f4f6 or #eceef2) as the slide fill
or card fill. It reads as a wireframe left at default. Better: a tinted off-white, a deepened
neutral, or a colour that belongs to the brand.

**The cool blue-charcoal dark.** On a slide: a slate-indigo near-black with a lilac or periwinkle
accent. It is the dark twin of the purple gradient. Better: a dark that was chosen: warm charcoal,
green-black, oxblood-black, or a deep version of the brand hue.

**Pastel candy gradients.** On a slide: butter-yellow into peach into pink, mint into lavender,
sherbet into cream, filling the background. Better: one considered tone, a photograph, or a gradient
that belongs to this brand only.

**Saturated accents.** On a slide: one vivid swatch splashed on the accent word, the bullet dots,
the number and the handle. Saturation is the tell, not the hue. Better: tonal accents, shifted much
lighter or darker than their surroundings and usually desaturated. Keep a loud colour for the one
place it earns.

**Colliding colours.** On a slide: two unrelated saturated hues fighting, or a muddy wash (a dim
brown, a grey-beige) under good content. Better: one disciplined palette held across every slide. A
monochrome or tightly related set beats a mix. Use related or complementary hues on purpose, not a
pile of swatches.

**Hard seams between slides.** On a slide: slide 3 glows warm and slide 4 is flat cold gray, so the
swipe hits a wall. Better: adjacent slides share or hand off their tone, so the set moves as one
surface. Save a hard colour break for the one place it means something, such as the reveal or the
closing slide.

**Text on warm reds.** On a slide: black text on terracotta or tomato, muddy and heavy. Better: white text, with the red deepened until white passes 4.5:1 (`#C8432B` with white is 4.9:1). Measure bright oranges: they usually carry black.

**Contrast.** On a slide: mid-grey text on a mid-grey fill, a pale tint of the accent on the accent.
Better: a real value gap, measured (numbers in section 10). When in doubt, push it further.

## 6. Light, glow and texture

**Background glow.** On a slide: a soft radial blob of the accent colour bleeding from a corner or
behind the headline to add "atmosphere". Better: no glow, or light with a chosen colour, direction
and falloff: a single directional wash or ray that someone clearly decided. A glow clipped into a
hard line by the slide edge or a box is the worst version.

**Radial halo behind an object.** On a slide: two faint concentric circles of glow behind a product,
a portrait or a number. Warmth does not rescue it. Better: light the object from one direction, or
leave it on a clean ground.

**Drifting blobs.** On a slide: three big blurred pastel circles melting into an aurora behind the
text. Muting the colours only makes a tidier version. Better: an authored background (a photograph,
an illustration, one grained tone) or a plain one.

**Grain over content.** On a slide: a noise layer on top of everything, muddying the text. Better:
grain lives on the background, under the content. One display word given a grain texture on purpose
can work; a sheet over all the text does not. Grain's real job is on large gradients, which band
into stripes (Instagram's compression makes it worse): dither fine grain into them.

**Grids and graph paper.** On a slide: faint grid lines behind the content, often fading out at the
edges, to look technical. A full-bleed grid reads as default even when faint. Better: no grid. If a
"blueprint" look truly fits the subject, keep it sparse and specific (a few ruler ticks, corner crop
marks, one real technical drawing).

**Glass.** On a slide: a frosted panel over a flat colour with nothing to blur, a smeared shadow,
banding. Better: skip it unless it sits over a real photograph and is flawless.

## 7. Boxes, labels and decoration

**Kickers and pills: a brand device, not a reflex.** These are fine, even good, when they are
done well and belong to the brand's system. A small mono kicker ("NEW ON THE SITE") set in the same
place on every post builds recognition; a pill that is part of the brand's own lockup (an event's
city name in a capsule) is identity. What reads as unchosen: a generic capsule with an icon and
"PRO TIP" or "THE FRAMEWORK" over every headline, a different tinted chip for every stat and tag, a
kicker that repeats what the headline says. Test: does the device carry information or identity,
and is it drawn with the same care as the headline? If not, drop it and let type, weight and
position do the ranking.

**Hairline borders on boxes.** On a slide: every card or stat box outlined in a faint 1px line.
Better: no box, or separate a panel from the ground with a small shift in tone and an edge in the
panel's own colour at low opacity. You should sense the edge more than see it.

**Bare decorative rules.** On a slide: a thin square-capped line under a heading, between list
items, down the side of a block, or a short fading tick beside a label. Better: real spacing and
hierarchy. If a line must exist, give it intent: round its caps or make it part of a shape the set
owns.

**Default shadows.** On a slide: an even soft shadow blooming around every card, photo or icon.
Variants: a blurred copy of the shape behind itself, a hard-edged gray box offset behind it to dodge
the shadow rule. Better: no shadow; depth from tone. If something must lift, one tight, low-offset
shadow from a single direction, tinted to the surface, not black.

**The accent-bar card.** On a slide: a dark box with one bright bar down its left edge holding a
number and caption. Better: lose the bar. If the edge matters, invent its shape (a notch, a chamfer,
a cut) so it reads as drawn for this set.

**The kitchen-sink card.** On a slide: one rounded card with an icon tile, a category pill, tag
pills, a divider and a big number. Better: keep the one element that carries the point.

**Decorative quote marks.** On a slide: a giant quote glyph above a centred quote, a fake avatar and
a job title. Better: set the quote with real type, scale and space, and credit a real, named person.
No invented testimonials or metrics, and no gradient circle with initials standing in for a photo:
use a real photo with permission, or just the name.

## 8. Icons, images and illustration

**Icons in tiles.** On a slide: an icon centred in a soft-coloured rounded square or circle, as a
slide's hero or beside each point. Logos in boxes are the same tell. Better: the bare mark on the
surface, sized and coloured with intent, or no icon.

**Stock line icons.** On a slide: a uniform thin-stroke icon set (the shapes every icon pack ships:
a shield with a tick, a document with a checkmark). Redrawing the same shapes by hand does not make
them yours. Better: no icon, or a small set drawn for this creator with one consistent construction.
Zero icons is not automatically better: if the set feels lifeless, add one authored visual, not the
icon pack.

**Crude illustrations.** On a slide: a bar chart built from rounded boxes with made-up values,
floating circles, dashed orbit rings, a fake stat card. Better: a real chart of real data, drawn
cleanly, or a real photograph or screenshot. A carefully built custom SVG object is the good
version: the difference is craft.

**Fake app windows.** On a slide: a dark rounded panel with three traffic-light dots holding a mock
dashboard or a fake code snippet calling a made-up function. Better: show the real thing (a real
screenshot, real code, the actual file) or nothing. A detailed, populated, real product view can be
the signature; an empty placeholder window never is.

**Floating tags on images.** On a slide: a small pill ("28°C & clear") stuck to the corner of a
photo. Better: caption the image with type outside it, or let the image speak.

**Hard image seams.** On a slide: a photo stopping in a hard horizontal line against a flat colour
block. Better: run the photo full bleed, or crop it deliberately to the margin system. A text scrim
over a photo sits only behind the text and fades out before any edge.

**Real logos only.** On a slide: invented company marks, or a "featured in" row the creator cannot
claim. Better: real marks, one quiet treatment, even sizing, only when true.

**One medium for images.** On a slide: a photo on slide 2, a 3D render on slide 4, flat vector on
slide 6. Better: one medium across the set (one photo style, one illustration style, one
limited-palette treatment). A limited palette also makes images blend into the slides.

## 9. Layout and composition

**Text jammed against edges.** On a slide: a line whose first letter touches the slide edge, a label
pressed into the top. Better: every text block has a deliberate margin from every edge it nears (see
section 10 for the numbers). A huge word cropped off the edge on purpose is a composition; ordinary
copy touching the edge is a missing margin.

**Clipped text.** On a slide: the tops of capitals sliced by a box, descenders cut by a mask, a word
cut at the slide edge. Better: clear the cut. Wherever you add a mask, a fixed-height box or a
bleed, pad the text fully inside what survives, then zoom into that edge on the PNG.

**Centering misses.** On a slide: a number sitting high in its circle, a label off-axis in its
shape, a "centred" headline nudged by trailing space. Better: centre what you meant to centre and
prove it on the rendered PNG, zoomed in. Optical centre is not always box centre.

**Ragged comparisons.** On a slide: a before/after or myth/fact pair where one column's longer text
pushes its rows down, so headings and lists no longer line up. Better: lay both columns on one grid,
reserve equal space for each row, and keep matching parts on the same line.

**Content flung to the far edges.** On a slide: the headline hard left, the handle hard right, dead
space between, nothing sharing an axis. Better: unless the asymmetry is composed, align pieces to
the same margins and balance the weight.

**The centred stack on every slide.** On a slide: kicker, headline, subline, all centred down the
middle, slide after slide. Better: change the axis, offset the pieces, let one element own the
frame, vary the composition with the content. Same for 01, 02, 03 down a vertical rail: give each
step its own slide, or compose the sequence another way.

**Recycling the same skeleton.** On a slide: every carousel this creator posts uses the same five
slide shapes with new words. Better: a recognisable identity (palette, type, signature) is good
across a series; the compositions inside it should still come from each post's content.

**The cover owns its frame.** On a slide: a cover that is a smaller version of the inside slides.
Better: the cover is composed as its own frame, with the biggest idea and the most scale. Slide 2
should also work as a first slide, since Instagram can show it to people who skipped the cover.

## 10. Legibility and the crop

Phone feeds show a 1080px-wide slide at roughly a third of its size, so sizes that look large in the
HTML read small in the hand. These sizes are at 1080px wide:

- Body text at least 40px. Headlines at least 80px. Nothing on any slide under 28px, including
  sources, handles and captions.
- Contrast: body at least 4.5:1, large text at least 3:1 (WCAG). Measure over photos too.
- Margins: keep text and anything important at least 60px from every edge.
- Grid crop: the profile grid shows the cover at 3:4, which keeps the centred 1012px of a
  1080px-wide slide and hides about 34px on each side. Keep the cover's key content inside that
  width plus a margin.
- The app overlays its own slide counter and controls, and their exact placement varies. Keep
  essential text out of the tight corners.

**The shrink test.** View the rendered cover and a few inside slides at about a fifth of their size
(around 216px wide, close to a grid thumbnail). The headline should still read and the hierarchy
should still be obvious. If it fails, cut words before cutting size.

## 11. Words on the slide

**Say less.** On a slide: a paragraph of body copy, or five bullet points of eight words each.
Better: one idea per slide, short lines, every line load-bearing.

**Real specificity.** On a slide: "Boost your productivity by 300%" with no source, "Steal my
framework", generic advice anyone could post. Better: real numbers with their source, real names,
real examples, the creator's own experience. Say what a number counts.

**Em dashes.** In slide copy, the em dash has become a marker of machine-written text. Use a colon,
a comma, a full stop or a new line.

## 12. The signature

Clean is the floor, not the goal. A carousel can pass every rule above and still be forgettable
because it has no signature. Decide the signature first; everything else supports it.

1. **One signature artifact.** One custom element that could not be pasted onto anyone else's post:
   a photograph the creator took, a real screenshot treated with care, one crafted SVG object, a
   recurring mark drawn for them, a number set enormous. Not a flat fill with text.
2. **Atmosphere, not a flat field.** The background is a considered environment: a photo, a texture,
   a toned surface, a scene. Calm and plain can be a choice, but flat gray behind boxes on every
   slide is the boring default.
3. **Layered depth.** Foreground type, a focal object, a ground. At least one element crosses a
   boundary (overlaps the type, bleeds off the edge, crosses into the next slide).
4. **Character in the display type.** The headline face is set large with conviction.
5. **One bespoke shape.** One invented geometry (a cut corner, a torn edge, a custom bracket) beats
   ten default rounded rectangles.
6. **Real specifics.** Real names, data, images and copy.

Do not use all six at full volume. Pick the signature, then add only what supports it.

## 13. What premium looks like

Most tells above are the lazy version of a real tool. The premium version is the same element,
clearly made on purpose for this one post.

- **Invented geometry.** A marker, divider or corner whose shape was drawn, not accepted.
- **Considered light.** A glow is fine when its colour, direction and falloff were chosen.
- **Fine grain.** Very low-opacity grain on the background to kill banding and add tactility. You
  should feel it, not see it.
- **Large-scale composition.** Oversized type, generous space, a giant word bleeding off one edge as
  a watermark. Each slide art-directed as one frame.
- **The oversized wordmark, done right.** On a closing slide, a huge name or handle works when it is
  centred or aligned to something, whole on every side it does not bleed from, and set with a
  decided case and spacing. Pasted big text is not a signature.

## 14. Field notes

**Take the design language from references, never the content.** When the user drops posts they
like, lift the palette mood, type energy, scale and kind of composition. Then write original copy
and build original slides. Reproducing a reference's headline or layout element for element is
copying, and it shows.

**"Creative" is not "realistic".** When a post should feel creative, an authored medium (one
illustration style, a riso or print look, a cyanotype tone) usually beats stock-style realism.

**Dead-looking is a fail on its own.** A set can break no rule and still be rejected as boring. On
still slides, life comes from scale changes between slides, a signature that travels through the
set, elements that continue across the seams, and one surprise slide. Calm is allowed; dead is not.

**Render before you judge.** Fonts that fail to load fall back silently, and an image that has not
loaded renders as an empty box. Check the PNGs, not the HTML, and confirm the real fonts are on the
page.

## 15. Final review

Walk this against the rendered PNGs. Fix, re-render, and walk it again for any slide you changed.

- [ ] Each slide reads alone; slide 2 works as a first slide.
- [ ] The cover is composed as its own frame, not a small inside slide.
- [ ] Structure fits the content (steps, ranking, story, comparison), not the 8-to-10 aphorism template.
- [ ] No progress dots or page counters unless asked; an arrow, if any, is a designed brand device.
- [ ] Any numbers belong to the content and are designed as type.
- [ ] Elements crossing a slide seam line up, and no text is cut by the seam.
- [ ] Fonts are the bundled set or the user's brand fonts, they rendered, and one family leads.
- [ ] Headlines are one or two lines, with no stranded accent word.
- [ ] No stray words: no single word or lone number alone on a line, in headlines, sublines or captions. Lines break on purpose.
- [ ] Any subline sits on two lines at most; if it ran to three, its size came down or words came out.
- [ ] Condensed display caps (Antonio) stacked on several lines have leading around 0.98, and the lines don't touch.
- [ ] Giant words and numerals have their tracking tuned per word; no letters collide (checked zoomed in).
- [ ] No gradient text, no serif-italic accent word as the whole personality.
- [ ] Palette is chosen: not purple or blue-to-purple, cream plus amber, slop gray, blue-charcoal or candy pastel by default.
- [ ] One disciplined palette across all slides; accents are tonal, not one loud swatch everywhere.
- [ ] Adjacent slides hand off their colour; any hard break is deliberate.
- [ ] No glows, halos, blobs or glossy 3D shapes by reflex; any light was chosen.
- [ ] Grain, if any, sits behind the text; large gradients do not band.
- [ ] No grid background, no fake app window, no crude placeholder chart.
- [ ] Any kicker, pill or arrow is a deliberate, well-drawn brand device, not filler; no icon tiles, emoji bullets or keyword-matched stock icons.
- [ ] No hairline-bordered boxes, decorative rules or default shadows.
- [ ] Body text at least 40px, headlines at least 80px, nothing under 28px.
- [ ] Body contrast at least 4.5:1, large text at least 3:1, including over photos.
- [ ] Text on warm reds (terracotta, tomato, brick, signal red) is white, and the red is deep enough for white to pass 4.5:1.
- [ ] Nothing important within 60px of an edge; the cover survives the centred 1012px grid crop.
- [ ] No text clipped, jammed against an edge or touching another element (checked zoomed in).
- [ ] Anything meant to be centred is centred, and comparison columns line up row for row.
- [ ] The headline still reads at a fifth of the size.
- [ ] Every number has a source or is the creator's own; no invented quotes, logos or testimonials.
- [ ] No em dashes in slide copy.
- [ ] One signature is clear, and the set looks like it belongs to this creator and no one else.
- [ ] The layouts were composed for this carousel from the look's grammar, not copied from an example deck or a previous post.
