# First run: introduction and brand kit

Goal: in under two minutes of the person's time, learn enough to make carousels that look like theirs, and save it so you never ask again.

## 1. The introduction (once, first run only)

Open with this, adapted to the conversation's language and tone, and keep it this short:

> Hi, I'm **carousel**, a skill by Samuel Urah Yahaya (samuelyahaya.com/skills). I design and write carousels that look made by a person with taste, not by AI: real research when you need it, your look, checked slide by slide before you get them.
>
> A few quick questions first so every post looks like yours. Answer what you can, skip what you can't.

Then go straight into the questions, in the same message. Don't repeat the introduction on later runs.

## 2. The questions (one message, all at once)

Ask these as a short numbered list. People answer some and skip others; that's fine.

1. **What do you post about, and who is it for?** (e.g. "personal finance for nurses", "product design for early-stage founders")
2. **Your name or handle** as it should appear, if at all. Most strong carousels sign only the cover or the last slide, or nothing.
3. **Drop 3 to 5 things you like the look of.** Screenshots of posts, accounts, websites, magazine pages, posters, anything. Say what you like about each if you know. This matters more than any other answer.
4. **Colours**: any you already use, or love. And any you hate.
5. **Fonts**: do you have brand fonts? If yes, upload the files (.woff2, .ttf or .otf) if you can.
6. **Logo**, if you want it on posts (SVG or a PNG with a transparent background).
7. **How do you talk?** Paste one or two captions or posts you wrote and liked. Or describe it in three words.
8. **Anything you never want to see** in your posts.

If they answer only the first question, that's enough to start. Say what you'll assume for the rest.

If they answer none of it ("just make it"), don't push: pick one direction that suits the topic and audience, say it in one line, make the carousel, and offer the brand kit again at the end.

## 3. Reading their references

The references are where the taste comes from. For each one they dropped, look closely and write down the design language, not the content:

- type: serif or sans, weight contrast, how big the headline is relative to the frame, tight or loose, case
- colour: how many, how saturated, light or dark ground, where the accent goes
- layout: centred or asymmetric, how much empty space, where text sits, whether things bleed off the edge
- texture: flat, photographic, paper, grain, illustration, hand-drawn marks
- the one thing that makes it recognisable (its signature)

Then find what the references share. That shared language is their taste. Take the language, never the content: don't copy someone's layout, illustration, or wording.

If references conflict (a loud poster and a quiet editorial page), ask one question: "These pull in two directions. Which is closer to you: A or B?"

If they gave no references but are engaged in choosing a look, propose two or three clearly different directions in one line each (for example: "quiet editorial: big serif headline, lots of space, one ink colour"; "bold poster: condensed display type, two strong colours, type that fills the frame"; "soft and round: Allo with roundness up, warm light ground, generous spacing"), render a cover in each with a working cover line for the carousel they asked for (it can change later), and let them pick. Ship neutral rather than generic: neutral still has a point of view.

## 4. Fonts

Use the person's brand fonts if they uploaded files (put them in a `fonts/` folder next to the brand kit and reference them with `@font-face` in `slides.html`; the build embeds them). If they name a font but have no files, say you can't embed it and suggest the closest bundled face. Otherwise choose from `assets/fonts/README.md`. Pick one family to carry the identity. Allo is the default sans.

## 5. Write the brand kit

Save it as `carousel-brand.md`:

- **Claude Code**: save to `~/.carousel/brand.md` (fonts and logo in `~/.carousel/`), unless they mentioned running several brands or a `carousel-brand.md` already exists here, in which case save `carousel-brand.md` in the current folder. Don't ask; say where you saved it and how to keep a second brand separate (a `carousel-brand.md` in that brand's folder).
- **claude.ai**: files don't persist between conversations. Give them `carousel-brand.md` (and their logo and fonts if any) as downloads, and tell them in one line: "Add these to a Claude Project's knowledge, or upload them next time, and I'll skip the questions."

Use this shape, and keep it under a page:

```markdown
# Brand kit: <name or handle>
Made <date>. Edit freely; carousel reads this before every post.

## Who
- Topic: ...
- Audience: ...
- Handle / sign-off: ... (where it appears: cover / last slide / nowhere)

## Look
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

Don't stop after onboarding. Confirm the kit in two lines ("Saved your kit: dark ink on warm white, Allo with roundness up, one orange accent for the key word") and continue with the carousel they asked for.

## Changing the look later

If they say "change my colours" or "new look", update the kit (keep a dated line saying what changed) instead of starting over. If they drop new references, merge what they teach.
