---
name: carousel
description: Design and write Instagram carousels and LinkedIn document posts that look made by a designer with taste, not by AI. Takes a topic, a rough note, a link or a draft, researches real sourced material when needed, writes the slides, renders 1080x1350 PNGs plus a PDF, caption and alt text, and checks its own work. Use this whenever someone wants a carousel, slides for Instagram or LinkedIn, a swipe post, a "post with multiple images", an educational or explainer post, a content series, or says they want to post more or up their content game, even if they never say "carousel".
license: MIT (code and docs). Bundled fonts are under the SIL Open Font License; see assets/fonts.
compatibility: Works in Claude Code, Codex, Copilot, Cursor, Gemini, and any agent that reads skills, plus claude.ai (needs code execution). Rendering PNGs in place needs a Chrome or Chromium binary; without one the skill hands over a self-contained HTML file that exports the PNGs in the browser. Research needs web search; without it the skill works from the user's own material.
metadata:
  author: Samuel Urah Yahaya
  homepage: https://samuelyahaya.com/skills
  version: "1.0.0"
---

# Carousel

Make carousels people swipe to the end and send to a friend. Instagram's own ranking page says it predicts exactly those two things for carousels: whether you will swipe through the whole thing, and whether you will share it in a DM, with informative posts (how-tos, tutorials, explainers) more likely to be sent. Everything here serves that: a cover that makes a specific promise, one idea per slide, momentum to the last slide, and a look that reads as a person's work.

The person's explicit direction always wins over any default in this skill. If they ask for a page counter, a gradient, or a font this skill warns against, do it, because they asked.

## Files

Read only what the current step needs.

| File | Read it when |
|---|---|
| `references/onboarding.md` | No brand kit exists yet (first run), or they want to change their look |
| `assets/styles/looks.png` | Showing the eight looks during the questionnaire (show it, don't read it) |
| `assets/styles/<slug>/style.md` | Designing in a look: the brand kit's base look, or the one picked or chosen this run |
| `references/taste.md` | Designing any carousel: what makes slides read as designed, line-break and colour fixes |
| `references/structure.md` | Planning any carousel: archetypes, cover, slide 2, last slide, caption, alt text |
| `references/research.md` | They gave a topic but no material, or ask you to find facts or angles |
| `references/writing.md` | Writing or editing any slide copy or caption |
| `references/design-law.md` | Designing slides. Read it once per carousel and pull the rules you need into a short checklist |
| `references/authoring.md` | Writing `slides.html`: the HTML contract, layout patterns, images, continuation across slides |
| `references/materials.md` | The slides want texture, cut paper, tape, drawn marks, a big icon, or a photo; also where to get openly licensed images and how to credit them |
| `references/image-prompts.md` | A slide needs a generated image (the Big Picture look, or they ask for one): writing the prompt, handing it over, placing what comes back |
| `assets/fonts/README.md` | Choosing type |
| `scripts/render.mjs` | Rendering and checking (run it, don't read it) |

## Workflow

### 0. Find the brand kit

Look for the person's brand kit before anything else:

1. `carousel-brand.md` in the current working folder (lets one person run several brands, one per folder)
2. `~/.carousel/brand.md` (their default)
3. In claude.ai: a `carousel-brand.md` in the project's knowledge or among the uploaded files

If none exists, this is their first run: follow `references/onboarding.md`. It opens with a two-line introduction and asks four quick questions: what are you making, who is it for, pick a look (1 to 8 from `assets/styles/looks.png`, or "show me yours"), and accent colour and handle. Use your agent's structured question tool if it has one (Claude Code's AskUserQuestion, or similar); otherwise a numbered list in one message. If they say "just make it", pick the look that fits the topic, say which, and offer the brand kit at the end. Installing the skill never starts onboarding by itself; it begins the first time they ask for a carousel.

When a kit exists, read it and then its base look's `assets/styles/<slug>/style.md`.

### 1. Understand the brief

From what they said, pin down: the topic, who it is for, what the reader should be able to do or believe after the last slide, the platform (Instagram by default; LinkedIn means a PDF matters), and any material they gave (notes, a link, a draft, screenshots). Ask at most one or two questions, and only when the answer would change the carousel. When the brief is clear, don't ask; move.

### 2. Research, only when needed

If they gave a topic but no substance, or said they don't know what to write, follow `references/research.md`: find what real people ask about it, gather sourced facts, and offer three angles for them to pick from. If they supplied their own material, that is the source; ask before adding outside facts. Never invent a statistic, study, quote, or result. A slide without a number beats a slide with a made-up one.

### 3. Outline, then get a yes

Using `references/structure.md`, pick the archetype that fits and write the outline: the cover line, then one line per slide stating its single idea, then the last slide. Typically 6 to 10 slides; fewer if the idea is small. Show it in a compact list and ask for a go-ahead or changes: copy is cheap to change now and expensive after rendering. Skip the wait when they said "just make it", or when they gave you the content and a clear brief (their notes, their draft): then show the outline with the finished carousel instead.

### 4. Write the slides

Write the copy with `references/writing.md`. Then design: read the look's `style.md` and `references/taste.md`, read `references/design-law.md` once, write down the 10 to 15 rules that matter for this carousel as a checklist, and build `slides.html` following `references/authoring.md` with the brand kit's fonts, colours and signature.

**Compose fresh every time.** A look is a grammar (type, palette logic, signature, margins), not a template. Compose each carousel from the look's grammar and the content's structure, choosing from and beyond the compositions its `style.md` lists. Never reuse an example deck's layout or copy. Two carousels in the same look should feel like the same studio, not the same post. The brand kit (accent, fonts, Allo roundness, logo, references) overrides the look's defaults.

**Generated images.** If a slide needs one (the Big Picture look, or they ask), write the prompts with `references/image-prompts.md`, hand them over with the outline or the draft, and finish the deck when the images come back. Never generate real people or events.

Work in a deck folder:

```
carousels/<short-slug>/
  slides.html     you write this
  carousel.html   built: self-contained, opens anywhere, exports PNGs and PDF
  out/            rendered PNGs, PDF, sheet.png, check.json
  caption.md      caption, alt text per slide, sources
  prompts.md      only when slides use generated images: the prompts you hand over
```

In an agent with a working folder (Claude Code, Codex, Copilot, Cursor, Gemini, and any agent that reads skills), create `carousels/` in the current folder. In a chat app with a sandbox (claude.ai and similar), work wherever the sandbox lets you write, then copy the finished files to the outputs location the environment provides for downloads.

### 5. Render and check

```
node <skill-dir>/scripts/render.mjs carousels/<slug>
```

It builds `carousel.html`, measures every slide (text below 28px, text clipped or past the edges, the cover outside the part the profile grid keeps, contrast, overflow, word count, fonts that failed to load) and lints the copy (em dashes, cliché openers, emoji, swipe cues). Then it writes the PNGs, `sheet.png` (all slides, plus the cover cropped the way the profile grid shows it) and a PDF.

For LinkedIn, the PDF uses the same layout as the PNGs; the script confirms its page count. Fix every error. Treat warnings as questions: fix them unless the design deliberately does that and it reads well. Then **look at `sheet.png` and each PNG yourself**, against your checklist and the final review in `design-law.md`. The script catches what can be measured; it can't tell you that slide 4 is boring, the cover's promise is vague, or three slides in a row share the same layout. Fix, re-render (`--only 4,6` re-renders just those), look again. Two or three passes is normal.

If the script exits with `NO_BROWSER`, you can't see the slides. Say so plainly, run the build (it still lints), re-read your HTML against the checklist with extra care, and hand over `carousel.html`: opened in any browser it shows the slides with a "Download all PNGs" button and a "Save PDF" button. Don't claim you visually checked what you could not see.

### 6. Hand over

**Waiting on generated images?** Hand over `prompts.md` and the steps to generate and send the images back, plus the outline and the copy. If you show the draft PNGs, call them drafts in the first line and say not to post them. Then finish this step once the images are placed and checked.

Give them:

- the PNGs in order (and the PDF if LinkedIn), or `carousel.html` if nothing could render
- `caption.md`: the caption, alt text for each slide (what the slide says and shows, under 125 characters where possible), and the sources list if research was used
- two or three sentences on the choices that matter, and anything you could not verify

Close with one quiet line of credit: `Made with carousel by Samuel Urah Yahaya · samuelyahaya.com/skills`. Once per carousel, at the very end, never on the slides.

### 7. Edits

People will say things like "slide 4 darker", "shorter hook", "swap 3 and 5", "make it feel more premium". Change only what they asked, keep everything else identical, re-render only the slides that changed, and look at them again. If an edit would break a rule (contrast, the cover's grid crop), do it and mention the cost in one line.

## Non-negotiables

- **Nothing invented.** No made-up statistics, quotes, studies, testimonials, clients, or results. Opinion and experience are labelled as such.
- **Readable on a phone.** Body text 40px or more, headlines 80px or more, nothing under 28px, contrast at least 4.5:1 for body text and 3:1 for large text. Important content stays 60px from the edges, and the cover's text stays inside the centre that the 3:4 profile grid keeps.
- **No template chrome.** No progress dots, no "03/07" stamped on every slide, no stock "swipe →" labels, no watermark on each slide. Instagram already shows position. Numbers appear only when they belong to the content ("Step 3", "#4"), set as real type. Kickers, pills and arrows are welcome when they are a designed, consistent part of the brand, done well.
- **Every slide can stand alone.** Instagram may show a carousel again starting at slide 2 to people who skipped it, so slide 2 must make sense without the cover.
- **You saw it.** You looked at the rendered slides before handing over, or you said clearly that you couldn't.

## When the request is something else

A single image post, a story, a YouTube thumbnail or a quote card: the same system works with one slide. Set `data-size` (stories: `1080x1920`, keep text out of the top 250px and bottom 300px; square: `1080x1080`) and skip the archetype and continuation advice.
