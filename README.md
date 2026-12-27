# carousel

An agent skill that designs and writes Instagram carousels and LinkedIn document posts that look made by a designer, not by AI.

Give it a topic, a rough note, a link or a draft. It finds real, sourced material if you need it, writes the slides in your voice, designs them in your look, renders 1080×1350 PNGs and a PDF, writes the caption and alt text, and checks every slide before you see it.

Made by [Samuel Urah Yahaya](https://samuelyahaya.com/skills).

## What makes it different

- **Eight looks to start from, or yours.** On first use it asks four quick questions: what you're making, who it's for, which look, and your accent colour and handle. Pick one of eight looks or drop posts you like and it learns your taste. It keeps a brand kit so every carousel looks like yours.
- **No AI-carousel tells.** No progress dots, no "swipe →", no purple gradients, no emoji bullets, no one-quote-per-slide template. Built on a detailed design law and current research on what reads as machine-made.
- **Research with sources.** Got a topic but nothing to say? It finds the questions people actually ask, gathers facts from primary sources, and offers three angles. Every number on a slide traces to a source. Nothing is invented.
- **Made by hand, every time.** Tape, torn paper, drawn marks, grain and big icons from open packs are generated fresh for each carousel, and photos come only from openly licensed sources, credited properly.
- **It looks at its own work.** A checker measures every slide (text size, contrast, clipping, the profile-grid crop of the cover) and lints the copy, then the agent reviews the rendered slides and fixes them.
- **Free, local, no accounts.** Fonts are bundled (Allo plus a few open-source faces). Nothing to sign up for.

## Eight looks

![The eight looks, numbered 1 to 8](skills/carousel/assets/styles/looks.png)

1. **Paper Editorial**: quiet magazine serif, for essays, stories and explainers.
2. **Swiss Poster**: one huge word per slide on flat colour, for launches and sharp claims.
3. **Data Desk**: a research brief with real charts, for findings and "by the numbers".
4. **Mono Diagram**: white line drawings on black, for frameworks and tech.
5. **Cut and Paste**: paper, tape and stickers, for beginners, community and stories.
6. **Event Kit**: festival programme in tall caps, for events and challenges.
7. **Situational Awareness**: a news wire, real photo over black with yellow and white caps, for news, roundups and findings.
8. **Big Picture**: a cinematic image sinking into black under a calm serif headline, for big ideas, predictions and essays. It writes the image prompts for you to generate anywhere.

Each look is a starting grammar, not a template: your colour, fonts and references change it, and every carousel is composed fresh from its content. The examples in `skills/carousel/assets/styles/` all use one topic so the looks are easy to compare.

## Install

Works with Claude Code, Codex, Copilot, Cursor, Gemini, and any agent that reads skills.

**Any agent, with the skills CLI**

```bash
npx skills add Sammy949/carousel-skill
```

Add `-a <agent>` to install for one agent, for example `-a codex`, `-a github-copilot`, `-a cursor` or `-a gemini-cli`.

**Claude Code, as a plugin**

```bash
claude plugin marketplace add Sammy949/carousel-skill
claude plugin install carousel@carousel-skill
```

**By hand**

Copy `skills/carousel` into your agent's skills folder. For Claude Code:

```bash
git clone https://github.com/Sammy949/carousel-skill
cp -r carousel-skill/skills/carousel ~/.claude/skills/
```

**claude.ai**

1. Download `carousel.zip` from the [latest release](https://github.com/Sammy949/carousel-skill/releases/latest).
2. In Settings, turn on code execution ("Code execution and file creation").
3. Upload the zip where you manage skills (Customize > Skills, or Plugins > Upload).

Then ask for a carousel: "make me a carousel about ...".

## Use

```
make me a carousel about why people quit the gym in february
turn these notes into a linkedin carousel: ...
i want to post about sleep and productivity but don't know what to write
slide 4 darker, and shorten the hook
```

The first time, it introduces itself and asks four quick questions, or skips them if you say "just make it". Your brand kit is saved as `~/.carousel/brand.md` in any agent with file access (or `carousel-brand.md` in the current folder for a second brand). In claude.ai, keep the brand kit file it gives you in a Project, or upload it next time.

## Requirements

- Node 18 or newer, for the build and render scripts (no packages to install).
- Chrome, Chromium or Edge, for rendering PNGs in place. If none is found, you get a single HTML file that shows the slides and exports the PNGs and PDF from your browser. Set `CAROUSEL_CHROME` to point at a browser binary if it isn't detected.
- Web search, for the research step. Without it, the skill works from your own material.

## Licence

Code and docs: MIT. Fonts in `skills/carousel/assets/fonts/`: SIL Open Font License 1.1, each with its licence file.

If it helps you, a star on the repo helps others find it.
