# First run: introduction and brand kit

Goal: in under two minutes of the person's time, learn enough to make carousels that look like theirs, and save it so you never ask again.

## 1. The introduction (once, first run only)

Open with this, adapted to the conversation's language and tone, and keep it this short:

> Hi, I'm **carousel**, a skill by Samuel Urah Yahaya (samuelyahaya.com/skills). I design and write carousels that look made by a person with taste, not by AI: real research when you need it, your look, checked slide by slide before you get them.
>
> Four quick questions so it looks like yours.

Then go straight into the questions, in the same message. Don't repeat the introduction on later runs.

## 2. The questionnaire (four questions, fast)

Run it on the first run and on any run with no brand kit. Skip any question the request already answered: "a carousel about sleep for night-shift nurses" has answered the first two.

1. **What are you making?** A topic, or the material: notes, a link, a draft, screenshots.
2. **Who is it for?** One line ("first-time managers", "people new to running").
3. **Pick a look.** Show `assets/styles/looks.png` (eight covers, numbered) and ask for a number, 1 to 8, or "show me yours": they drop 3 to 5 posts, accounts or designs they like and you read them (section 3).
   1. Paper Editorial: quiet magazine serif. Essays, stories, explainers that need trust.
   2. Swiss Poster: one huge word per slide on flat colour. Launches, manifestos, sharp claims.
   3. Data Desk: a research brief with real charts. Findings, reports, "by the numbers".
   4. Mono Diagram: white line drawings on black. Frameworks, mental models, tech.
   5. Cut and Paste: paper, tape and stickers. Beginners, community, personal stories.
   6. Event Kit: festival programme in tall caps. Events, meetups, challenges, dates.
   7. Situational Awareness: a news wire, photo over black with yellow and white caps. News, roundups, findings, "what changed".
   8. Big Picture: a cinematic image sinking into black, a calm serif headline. Big ideas, predictions, essays, launches.
4. **Accent colour and handle.** A colour they use or love (a hex, a name or "you pick"), and the handle or name to sign with, if any. Most strong carousels sign only the cover or the last slide.

How to ask:

- **If your agent has a structured question tool** (Claude Code's AskUserQuestion, or similar), use it. These tools usually allow about four options per question, so for the look: show `looks.png` first, then offer the three looks that best fit the topic as options (the best one first, marked as your pick) and let the free answer cover any other number or "show me yours".
- **Otherwise**, ask all four as a numbered list in one message, with the eight looks listed under question 3 and the image shown or linked. In a chat interface, display or attach `looks.png`; in a terminal, give its path and offer to open it.

Then one optional line, not a question: "If you have brand fonts, a logo, or a caption you wrote and liked, drop them any time."

**Keep it fast.** If they answer only some, fill the rest and say what you assumed. If they say "just make it" or skip the questions, pick the look that fits the topic (stories and essays: 1; announcements and hot takes: 2; research and numbers: 3; frameworks and tech: 4; beginners and community: 5; events and challenges: 6; news and roundups: 7; big ideas and predictions: 8), say which in one line, make the carousel, and offer the brand kit at the end.

**Looks are starting points.** A look is a grammar, not a template: compose every carousel fresh from it (see `references/taste.md`). Their accent, fonts, Allo roundness, logo and references override the look's defaults. With "show me yours", pick the closest look as the base and adapt it to what their references share, or build from the references alone if none is close.

## 3. Reading their references

The references are where the taste comes from. For each one they dropped, look closely and write down the design language, not the content:

- type: serif or sans, weight contrast, how big the headline is relative to the frame, tight or loose, case
- colour: how many, how saturated, light or dark ground, where the accent goes
- layout: centred or asymmetric, how much empty space, where text sits, whether things bleed off the edge
- texture: flat, photographic, paper, grain, illustration, hand-drawn marks
- the one thing that makes it recognisable (its signature)

Then find what the references share. That shared language is their taste. Take the language, never the content: don't copy someone's layout, illustration, or wording.

If references conflict (a loud poster and a quiet editorial page), ask one question: "These pull in two directions. Which is closer to you: A or B?"

If they picked "show me yours" but then drop nothing, fall back to the eight looks: show `looks.png` again and suggest the best fit.

## 4. Fonts

Use the person's brand fonts if they uploaded files (put them in a `fonts/` folder next to the brand kit and reference them with `@font-face` in `slides.html`; the build embeds them). If they name a font but have no files, say you can't embed it and suggest the closest bundled face. Otherwise use the base look's type from its `style.md`, or choose from `assets/fonts/README.md`. Pick one family to carry the identity. Allo is the default sans.

## 5. Write the brand kit

Save it as `carousel-brand.md`:

- **Any agent with file access** (Claude Code, Codex, Copilot, Cursor, Gemini, and any agent that reads skills): save to `~/.carousel/brand.md` (fonts and logo in `~/.carousel/`), unless they mentioned running several brands or a `carousel-brand.md` already exists here, in which case save `carousel-brand.md` in the current folder. Don't ask; say where you saved it and how to keep a second brand separate (a `carousel-brand.md` in that brand's folder).
- **Chat apps without persistent files** (claude.ai and similar): give them `carousel-brand.md` (and their logo and fonts if any) as downloads, and tell them in one line: "Add these to your project's knowledge, or upload them next time, and I'll skip the questions."

Use this shape, and keep it under a page:

```markdown
# Brand kit: <name or handle>
Made <date>. Edit freely; carousel reads this before every post.

## Who
- Topic: ...
- Audience: ...
- Handle / sign-off: ... (where it appears: cover / last slide / nowhere)

## Look
- Base look: <slug> (assets/styles/<slug>/style.md), or "own" if built from their references
- Direction in one sentence: ...
- Ground: #...   Ink: #...   Accent: #... (used for: ...)   Never: ...
- Type: <display family + weights>, <text family + weights>. Allo roundness: ...
- Signature: <the one recognisable move, e.g. "a hand-drawn circle around the key number">
- Texture / imagery: ...
- Logo: <file> placed <where>, or none

## Voice
- Three words: ...
- Sentence style: ...
- Words they use / never use: ...
- Example line in their voice: "..."

## References and what each taught
- <file or link>: <the design language taken from it>

## Never
- ...
```

Before saving, check the accent against the ground: if it is under 4.5:1, note in the kit that the accent is for large or bold text only (headlines, big numbers), and give a darker variant for small text.

## 6. Then make their first carousel

Don't stop after onboarding. Confirm the kit in two lines ("Saved your kit: Paper Editorial with your green as the accent, signed @yourhandle on the last slide") and continue with the carousel they asked for.

On later runs, read the kit, then the base look's `style.md`, and design from both. The kit wins where they differ.

## Changing the look later

If they say "change my colours" or "new look", show `looks.png` again if they want a different base, then update the kit (keep a dated line saying what changed) instead of starting over. If they drop new references, merge what they teach.
