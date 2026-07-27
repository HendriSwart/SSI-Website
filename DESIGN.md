# SSI Group — Visual Redesign Direction

## Concept: "The Title Block"
Property marketing set like a beautifully drafted architectural drawing set. Warm plaster
paper, deep charcoal billboard panels, hairline gold survey lines, a serif display face with
real presence, and unit data treated as designed spec sheets — not paragraphs.

Palette and materials come from the subject's own world: SSI's gold mark, Imbali's bronze
lotus, Ponta's palm green and earth brown, grey render and charcoal roof sheeting of the
actual units, brick paving, Highveld sky.

## Tokens (three-layer: primitive → semantic → component)

### Colour
| Token | Value | Use |
|---|---|---|
| paper | #F7F4EF | page background (warm plaster) |
| surface | #FFFFFF | cards / spec sheets |
| ink | #22262B | headings/body |
| ink-muted | #565E66 | secondary text (≥4.5:1 on paper) |
| panel | #212529 | charcoal billboard/hero panels |
| on-panel | #F4F1EA | text on panel |
| gold | #C9A227 | brand accent: rules, ticks, highlights |
| gold-ink | #8A6C14 | gold-toned small text on light bg |
| gold-bright | #D9B23A | gold on charcoal |
| border | #E4DED2 | hairlines |
| imbali | #8C5A38 / #5E3D24 | Imbali bronze accents |
| ponta-green | #2E6B3E | Ponta accents |
| ponta-brown | #6E4E2A | Ponta accents |

### Type
- Display: **Fraunces** (variable, 600–700, optical sizing) — headings, prices.
- Body/data: **Archivo** (variable 400–700) — body, labels, nav; tabular-nums for prices.
- Fluid scale ~1.25 ratio; body 17px/1.65; micro-caps labels (uppercase, +0.08em).

### Space / radius / elevation / motion
- 8pt rhythm (4–128). Container 1160px.
- Radius: 6 / 10 / 16. Shadow scale: e1 hairline lift, e2 card, e3 floating hero imagery
  (warm-tinted, soft).
- Motion tokens: ease-out cubic-bezier(.22,1,.36,1); 180/280/450ms; reveal stagger 70ms.
  All animation transform/opacity only; fully disabled under prefers-reduced-motion.

## Signature elements
1. **Survey-line dividers** — hairline gold rule with square plot-corner ticks.
2. **Spec sheets** — unit pricing/specs as architectural title blocks: type badge with m²,
   large Fraunces price, small-caps spec grid, bond data in tabular figures.
3. **Charcoal billboards** — home/hero panels: floating render imagery with layered
   parallax + soft depth, brand logo chip, brand-coloured hairline.
4. **3D restraint** — perspective tilt (≤5°) on development cards, parallax on hero
   imagery, elevation layering. No spinning gimmicks; degrades to static.

## Anti-generic critique applied
- No Inter-plus-purple-gradient, no glassmorphism cards, no emoji icons (inline SVG only),
  no uniform rounded-2xl, no centered-hero-with-two-buttons template.
- Each development keeps its own identity (Imbali bronze/serif calm; Ponta green/brown)
  inside the SSI system via per-brand accent tokens on shared components.

## Hard rules carried from the brief
- All copy, prices, images, links, slugs, embeds byte-for-byte from the live site
  (including quirks: "Imbali Esate" headline, "2.." list item, "Imbali estate" heading).
- Mapplic live sales maps + Zoho CRM form + reCAPTCHA + Google Maps + YouTube embedded
  with identical parameters.
- A11y: skip link, visible focus, 4.5:1 contrast, alt text, keyboard dropdowns.
- Performance: self-hosted variable fonts (2 files, ~100KB), Zoho-generated thumbnails for
  gallery grids, lazy-loading below the fold, no framework.
