# Look 3: Data Desk

A well-made research brief: precise, generous, trustworthy. Every data slide shows one number or one chart, with its source.

Example: `example/slides.html`. Previews: `preview-cover.png`, `preview-inside.png`.

## Type

- Headlines: **Besley** weight 500, 80 to 96px, line-height 1.04, tracking -0.015em. Questions and findings in sentence case.
- Statistics: **Allo** weight 200 at 330px, tracking -0.04em, in the highlight colour, with the unit at 90px weight 300 in the ink.
- Chart labels and values: Allo 34px (labels) and 84px weight 300 (values), set directly on the chart.
- Small labels: Allo 30px uppercase, tracking 0.12em, muted, with `data-note`. Source lines: Allo 28px, muted, `data-note`, on every data slide.
- Scale: 330 / 96 / 84 / 80 / 44 / 34 / 30 / 28.

## Palette

- Default: deep navy `#13213A`, warm ink `#EEE8DA`, muted label `#9FB0C8` (7.3:1), highlight gold `#E3B341` (8.3:1), rule `#3B4D6B` (rules and outlines only, never text).
- Gold marks the one number or data point that matters on each slide. Nothing else is gold.
- Category colours, if a chart needs them: two to four, encoding data only.
- Brand accent: it replaces the gold. On the navy it needs 3:1 for big numerals and 4.5:1 for labels; lighten it if not. A light paper ground (`#F4F1EA` with ink `#13213A`) also works; then the accent must pass 4.5:1 on the paper.

## Layout grammar

- Padding 96px top and bottom, 88px sides. Label, headline, the data, source: always in that order, top to bottom.
- One chart or one number per slide. Charts are drawn as inline SVG: lines, ranges, dot grids (waffles), bars with thin rules. Label directly; no legend.
- A comparison sits next to a big number in plain outlined boxes ("Fastest 18 / Slowest 254").
- Real data only. A shape without numbers (the cover's curve) says "shape from <source>" in its source line.

## Signature move

One data mark travels through the set: the gold curve on the cover becomes the gold dot on the range, the gold dots of the waffle. Numbers are set as display type.

## Templates

- **Cover**: label, a real question as the headline, a simple chart of the finding's shape, source line.
- **Statement**: label, headline finding, a chart that proves it.
- **Number**: the giant thin numeral with its unit, comparison boxes, source.
- **List / steps**: numbered rows separated by 2px rules, numbers in thin gold Allo, 44px text.
- **Quote**: Besley 72px, the source's real name and role in a label below.
- **Closing**: "what to do with it" as a short numbered list, handle in the foot.

## Best for

Research findings, reports, market facts, "by the numbers" posts, LinkedIn insight carousels.

## Avoid in this look

- Invented or rounded-up numbers, or axes with made-up values.
- Spreadsheet-default charts: gridlines, legends, 3D, every series coloured.
- More than one highlight per slide.
- Purple or blue-to-purple grounds: the navy is deliberately warm-inked and gold-lit.
