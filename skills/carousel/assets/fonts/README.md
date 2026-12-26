# Fonts

Five families, all bundled as local woff2 so slides render with no network. In `slides.html`, just name the family in your CSS (`font-family: "Allo"`): the build embeds the files for the families you use. Don't link `fonts.css` yourself. Every font is under the SIL Open Font License 1.1; its `OFL.txt` sits in its folder and must travel with it.

| Family | Role | Axes and range | Character | Italic |
|---|---|---|---|---|
| `"Allo"` | sans, the only one | wght 100-900, opsz 9-32, ROND 0-100 | Inter's skeleton with softened, rounder corners; clean but warm | not bundled; the browser slants it |
| `"Literata"` | text and editorial serif | wght 200-900, opsz 7-72 | calm book serif that turns sharp and elegant at headline sizes | yes |
| `"Besley"` | display serif | wght 400-900 | chunky Clarendon-style slab serif; loud and friendly at 700-900 | yes |
| `"Antonio"` | condensed display | wght 100-700 | tall poster gothic for short, huge headlines | no |
| `"Martian Mono"` | mono, numbers and data only | wght 100-800, wdth 75-112.5 | wide, squarish mono that makes figures look engineered | no |

## Pairings that work

- Allo alone. One family can carry a whole carousel: heavy Allo for the hook, regular for body.
- Literata headline (opsz high, 400-600) + Allo body. Editorial, quiet, trustworthy.
- Besley headline (800-900) + Allo body. Warm and confident; good for personal stories and opinions.
- Antonio headline (600-700, uppercase or not) + Allo body. Punchy, poster-like; good for lists and hot takes.
- Literata alone, with its italic for emphasis. Essays and quotes.
- Martian Mono only for numbers, stats, dates and data, beside any of the above. Never for paragraphs.

Use at most two families per carousel (Martian Mono for figures may be a third). Do not pair the two serifs, or Antonio with Besley.

## Allo specifics

- Roundness: `font-variation-settings: "ROND" 0` is sharp, `50` is the default ("friendly"), `100` is fully round. It shows mostly at heading sizes (40 px and up); at body sizes leave it alone. Set it on the heading element only.
- Optical size follows the font size on its own. To keep text spacing at large sizes: `font-optical-sizing: none`.
- Features: `ss01` single-storey a, `ss02` disambiguation (I l 1 0), `ss03` open 4 6 9, `tnum` tabular figures, `zero` slashed zero, `case` capital punctuation, `frac` fractions. Turn on with `font-feature-settings: "ss01" 1, "tnum" 1`.
- Allo turns typed `->` and `=>` into arrows by default (`clig`). Use `font-feature-settings: "clig" 0` to keep them literal.
- If you set ROND with `font-variation-settings`, the browser still drives weight from `font-weight`; do not also put `"wght"` in the same rule.

## Other notes

- Literata and Besley include `tnum`; use it for figures in tables. Martian Mono is monospaced already.
- Martian Mono defaults to `font-stretch: 100%`; `font-stretch: 112.5%` gives its full wide cut, `75%` its narrow one.
- Coverage: Latin and Latin Extended in all five; Vietnamese in Allo and Literata. Allo and Literata have the naira sign (₦) and arrows; Martian Mono has arrows but no ₦; Besley and Antonio have neither. None has the Hausa hooked letters (ɓ ɗ ƙ ƴ); text needing them falls back to another font.
- The Google families were cut to Latin and Latin Extended with all OpenType features kept. Allo is the unmodified upstream variable file.

## Sources and licences

| Family | Designer | Source | Licence |
|---|---|---|---|
| Allo 1.2.5 | Josh Puckett (built on Inter, The Inter Project Authors) | allo.joshpuckett.me, github.com/joshpuckett/allo | OFL 1.1, no Reserved Font Name |
| Literata 3.103 | TypeTogether | github.com/google/fonts, ofl/literata | OFL 1.1, no Reserved Font Name |
| Besley 2.001 | Owen Earl (Indestructible Type) | github.com/google/fonts, ofl/besley | OFL 1.1, no Reserved Font Name |
| Antonio 1.002 | Vernon Adams | github.com/google/fonts, ofl/antonio | OFL 1.1, no Reserved Font Name |
| Martian Mono 1.000 | Roman Shamin, Evil Martians | github.com/google/fonts, ofl/martianmono | OFL 1.1, no Reserved Font Name |
