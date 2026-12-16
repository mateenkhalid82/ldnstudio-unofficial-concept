# Design notes — "Complex → simple"

## Concept
Studio LDN's line is *making the complex simple*. The page has one memorable thing: a single contour orb (WebGL) that travels down the page with you. It begins tangled and topographic (research, complexity), calms as you read, and ends as one clean navy disc with a single cyan ring, and the contact form lives inside it. Everything else stays quiet so that story reads.

## Tokens
| Name | Hex | Role |
|---|---|---|
| Ink | `#050038` | text on light, dark sections, the resolved disc |
| Night | `#110925` | work chapters |
| Signal | `#77E3FA` | the one accent: rings, buttons, active states |
| Ice | `#D3F5FE` | page colour where the orb is visible |
| Paper | `#FFFFFF` | logos band, cards on light |
| Mist | `rgb(5 0 56 / .6)` | secondary text on light |

Type: Poppins 600 for display (tight, −0.035em, sentence case); Mulish 300/400 for reading text. Scale 1.333 from 16px: 16 · 21 · 28 · 38 · 50 · 67 · 89. No all-caps labels; labels are Mulish 500 sentence case.

## Layout
- Left-aligned text throughout; the orb is the only centred object.
- Light sections (hero, intro… values, contact) are transparent so the fixed orb shows through; opaque sections (logos, work, footer) slide over it like pages.
- Body colour shifts Ice ↔ Ink between transparent sections.

## Motion rules
- One orchestrated load moment: the orb unfolds from a single ring into contours, the headline rises line by line, the panel slides up.
- Everything else is the scroll story (orb travels and simplifies; intro words come into focus; cards move with the horizontal strips). No decorative idle effects beyond the orb itself.
- Reduced motion: static orb, all content visible.

## Menu and footer
- The menu opens as a circle growing from the menu button (the page's closing shape). Behind the links, contour rings sit tangled; pointing at or focusing a link calms them into perfect circles.
- The footer opens with a band of contour lines that flatten into straight lines by the end of the page, and part around the cursor.
- Both use `js/contours.js` (SVG; animates only while visible; static under reduced motion).

## Cut on purpose
Marquees, grain, custom cursor, count-up stats, random-char reveals, card fly-ins/skew, magnetic buttons, 01/02/03 numbering, "→" in links, preloader counter, extra orbs, giant footer mark.
