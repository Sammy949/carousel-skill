# carousel

An agent skill that designs and writes Instagram carousels and LinkedIn document posts that look made by a designer, not by AI.

Give it a topic, a rough note, a link or a draft. It finds real, sourced material if you need it, writes the slides in your voice, designs them in your look, renders 1080×1350 PNGs and a PDF, writes the caption and alt text, and checks every slide before you see it.

Made by [Samuel Urah Yahaya](https://samuelyahaya.com/skills).

## What makes it different

- **Your look, learned from what you like.** On first use it asks a few questions and invites you to drop posts and designs you like, then keeps a brand kit so every carousel looks like yours.
- **No AI-carousel tells.** No progress dots, no "swipe →", no purple gradients, no emoji bullets, no one-quote-per-slide template. Built on a detailed design law and current research on what reads as machine-made.
- **Research with sources.** Got a topic but nothing to say? It finds the questions people actually ask, gathers facts from primary sources, and offers three angles. Every number on a slide traces to a source. Nothing is invented.
- **It looks at its own work.** A checker measures every slide (text size, contrast, clipping, the profile-grid crop of the cover) and lints the copy, then the agent reviews the rendered slides and fixes them.
- **Free, local, no accounts.** Fonts are bundled (Allo plus a few open-source faces). Nothing to sign up for.

## Install

**Any agent, with the skills CLI**

```bash
npx skills add Sammy949/carousel-skill
```

**Claude Code, as a plugin**

```bash
claude plugin marketplace add Sammy949/carousel-skill
claude plugin install carousel@carousel-skill
```

**Claude Code, by hand**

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

The first time, it introduces itself and asks a few questions. Answer what you can. Your brand kit is saved as `~/.carousel/brand.md` in Claude Code (or `carousel-brand.md` in the current folder for a second brand). In claude.ai, keep the brand kit file it gives you in a Project, or upload it next time.

## Requirements

- Node 18 or newer, for the build and render scripts (no packages to install).
- Chrome, Chromium or Edge, for rendering PNGs in place. If none is found, you get a single HTML file that shows the slides and exports the PNGs and PDF from your browser. Set `CAROUSEL_CHROME` to point at a browser binary if it isn't detected.
- Web search, for the research step. Without it, the skill works from your own material.

## Licence

Code and docs: MIT. Fonts in `skills/carousel/assets/fonts/`: SIL Open Font License 1.1, each with its licence file.

If it helps you, a star on the repo helps others find it.
