# Research: from a bare topic to slides worth sending

Use this when someone gives a topic but no material ("a carousel about sleep and productivity"), says they don't know what to write, or asks for facts, stats or angles. Skip it when they supplied the material: their notes, link or draft is the source, and you ask before adding anything from outside.

The point is substance. Generic advice is what makes a carousel feel AI-made even when the design is good. Real questions, real numbers with their sources, and a specific angle are what make it worth sending.

## 0. Check your tools

You need web search for this. If you have no search tool, or it fails:

- Say so in one line. In claude.ai, web search is switched on from the "+" menu in the chat box or in settings (on Team and Enterprise plans an admin may control it).
- Offer to continue offline: you'll work from what they tell you, from their own experience, and from general knowledge clearly labelled as such, with **no statistics and no named studies**. Ask two or three questions to draw out what they know ("What's the mistake you see most?", "What changed for you?").

If you can run subagents (Claude Code), you may hand steps 1 to 3 to one, with this file's rules in its brief. Keep the angle choice (step 4) with the person.

## 1. Find the real question

Search for what people actually ask and how they word it: forums, Reddit, Quora, Q&A sites, comment sections, "people also ask". Note 3 to 5 real phrasings and the pain behind them. Read the answers people found useful, not just the question titles. If forum pages can't be fetched, search snippets are enough for phrasing.

Forum content tells you the angle and the words. It is never the source of a fact.

Some sites block fetching (PubMed, journal sites, government pages often do). Try the PDF, the publisher's page, Europe PMC, or another copy of the same document. If you can only see a search snippet, use a number from it only when the snippet quotes the source directly, and say in the sources table that you verified from the abstract or snippet. If you can't see the source's own words at all, drop the claim.

## 2. Find the evidence

Run 3 to 6 searches aimed at strong sources. For every fact or number that might go on a slide, open the original and copy the exact wording, the date and the population it applies to.

Source tiers:

- **T1**: primary research, official statistics (national statistics offices, WHO, CDC and peers), original documents, the company's own announcement for claims about that company.
- **T2**: reputable press or expert bodies that cite a T1 source. Follow the citation to T1 when you can.
- **T3**: practitioner blogs, forums, social posts. Use them for angles, examples and wording only.
- **Not evidence**: content farms, AI-written listicles, "studies show" with no named study, stats aggregator pages that don't link the original.

Rules borrowed from fact-checkers: go to the original study, not the story about it. Check units (millions vs billions, percent vs percentage points), the year and who was measured. Redo any arithmetic yourself. Several secondary sources repeating the same number are one source if they all trace to the same place.

Health, money and legal topics: T1 only for any claim, plus a short "general information, not advice" note in the caption.

Prefer sources from the last five years; flag anything older on the slide or in the caption if it matters.

## 3. Build the sources table

Every claim that might appear on a slide gets a row. A claim with no row doesn't go on a slide.

```
| # | Claim as it would read on the slide | Exact quote from the source | Source, URL | Date | Tier |
```

Under the table:

- **Real questions people ask**: "...", "...", "..."
- **Gaps**: claims you wanted but couldn't source, so they were dropped (or turned into clearly labelled opinion).

## 4. Offer three angles

Each angle is a different carousel, not a rewording. For each, give:

- the archetype (see `structure.md`) and a cover line
- 5 to 8 one-line slide ideas
- which source rows it relies on

Angle types that work: answer the question people keep asking; the common mistake; myth vs what the evidence says; one surprising number and what it means (T1 only); a framework or steps; a before and after; "what I'd do if..." (only with the person's own experience); a contrarian take (only when the evidence backs it).

Then stop and let them pick, combine, or redirect. If they said "just make it", pick the strongest and say why in one line.

## 5. Write

Draft the chosen angle with `writing.md`. Then check claim by claim: every number and factual statement on a slide maps to a row, matches the source's wording in meaning, keeps its units and year, and is rounded only where the meaning survives. Quotes are word for word and attributed to whoever actually said them.

Put the sources in `caption.md` and, if the person wants, on a final "Sources" slide.

## What to say when there's nothing good

"I couldn't find a solid source for X, so I've left it out" is a good sentence. Turn the point into labelled opinion or experience ("In my experience...", "My rule:"), or drop it. Never fill the gap with a plausible number.
