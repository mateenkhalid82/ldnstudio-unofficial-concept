# Content map — makedesign.tech layout × Studio LDN content & colours

Template = makedesign.tech layout and motion ([MAKEDESIGN_CASE_STUDY.md](MAKEDESIGN_CASE_STUDY.md)).
Content + colours = Studio LDN ([CASE_STUDY.md](CASE_STUDY.md), [site-content/](site-content/INDEX.md)).
Status: ✔ ready · ⚠ needs a decision or an asset · ✖ switched off. **Nothing is built until this map is approved.**

## 0. Decisions (2026-12-16)

- Fonts: Poppins + Mulish.
- Scope: **homepage only**; links to inner pages go to the live studioldn.com.au pages for now.
- Testimonials: **in**, as an extra pinned card group after Values / Approach.
- Client logos: **in**, as a row under the intro.
- 3D visuals: **rendered in Blender** as navy/cyan loops (MP4), placeholders until then.
- Contact form: **no backend yet**; shows the success message, sends nothing.
- Defaults taken (change if wrong): chapter (d) = LDN Pulse + LDN AI Lab; 4 cards per values/approach group in 4 columns; footer dot map = Australia; logo PNG until an SVG is supplied.

## 1. Colour swap

| makedesign | → LDN | Where |
|---|---|---|
| yellow `#F9C518` | cyan `#77E3FA` | buttons, hero panel, active chapter, menu button, footer wordmark |
| text on yellow `#282828` | navy `#050038` | button / panel text |
| `#282828` (nav, cards) | navy `#050038` | nav bar, bento cards |
| `#0C0A0B` (dark sections) | deep purple-navy `#110925` | intro, design chapters |
| dark gradient `#282828→#0C0A0B` | `#050038 → #110925` | footer |
| beige gradient `#E9E4D5→#FFFEFD` | ice `#D3F5FE → #FFFFFF` | hero |
| grey gradient `#FFF→#BFBFBF` | `#FFFFFF → #D6F7FE` | benefits, contact |
| preloader `#FBFAF8` | navy `#050038`, counter in cyan | preloader |
| muted greys | `#757575`, `#999999`, `#EEEEEE` | secondary text, lines |
| — | orange `#F55C2C` | optional small accent (LDN kit has it); unused by default |

Contrast check: navy text on cyan ≈ 13:1, cyan on navy ≈ 13:1, white on `#110925` ≈ 18:1. All pass WCAG AA.

## 2. Fonts (makedesign's are licensed and can't be copied)

| makedesign | Option A: LDN brand (recommended) | Option B: closest free look |
|---|---|---|
| Neue Haas (headings + body) | **Poppins** headings, **Mulish** body | Inter Tight |
| Led Counter (buttons, labels, counter) | Poppins 600, lowercase with 1.5px tracking (LDN button style) | **Doto** or Silkscreen (Google pixel fonts) |

✔ Decided 2026-12-16: **Option A — Poppins (headings, buttons, labels, counter) + Mulish (body)**. Uppercase makedesign-style headings keep `text-transform: uppercase`; Poppins 500 for big headings to stay close to Neue Haas' weight, Poppins 600 lowercase + 1.5px tracking for buttons.

## 3. Section map

| makedesign section | ← LDN content | Source | Status |
|---|---|---|---|
| **Preloader** 0→100, 4 s | same, navy bg + cyan counter | — | ✔ |
| **Nav** wordmark · EN/ES · BOOK A DEMO · ☰ | LDN logo (`2020/08/LDN.png`; need SVG) · **no EN/ES** · button "contact us" → /contact · ☰ | global header | ⚠ logo SVG from LDN |
| **Menu overlay** (4 huge links, email, city, form) | 8 links: Home, Our work, About, Our services, Brand research, LDN AI Lab, News & insights, Contact · info@studioldn.com.au · +61 410 474 282 · 100 Harris St, Pyrmont NSW 2009 · short contact form | `_global-header-footer-popup.md` | ✔ |
| **Hero**: 3 words around sphere | **RESEARCH / UX / BRAND** (the site's own SEO title: "Research, UX & Brand Agency") | home SEO title | ✔ |
| Hero panel H1 + 3 bullets + 2 buttons | H1 "Making the complex simple." · bullets: Audit & insight research · UX & experience design · Brand strategy & identity · buttons "our work" (dark) + "contact us" (cyan) | home.md | ✔ |
| Hero 3D sphere video | LDN-coloured 3D object loop (navy/cyan) | — | ⚠ asset to make (makedesign's videos can't be reused) |
| **Intro** heading + paragraph | "Helping brands grow since 2018." + "Combining human creativity with insight-led research to create digital experiences with purpose and impact." | home.md | ✔ |
| **#design** sidebar chapters DESIGN / ESTIMATE / SHOP | **WORK / SERVICES / LABS** | — | ✔ |
| Chapter (a) "Real world, real data", 6 bento cards | **"Our work."** 7 case cards: IKEA Family · Hola Health · MiniMed · FP Markets · MedLuma AI · Wamo · University of Sydney (image, title, client, tags) | home.md + posts/ | ✔ |
| Chapter (b) "Limitless interior customization", 7 cards + photo | **"Our services."** 7 cards: Audit & insight research · UX & experience design · Brand strategy & identity · Digital product & platform development · AI-driven CRO · LDN AI Lab · Brand research (title, 1-line, "Learn more →") | our-services.md | ✔ |
| Chapter (c) "Instant project estimation" photo + hotspots + price list | **Featured: IKEA Family**: full-bleed `ikea-family-hero.jpg`, hotspots = 37% more sign-ups · 23,000 new members · 18% add-to-cart; side list = the 4 IKEA services (UX audit, Loyalty strategy, UX design, CRO) | posts/ikea-family-loyalty-redesign.md | ✔ |
| Chapter (d) "Furniture purchase" glass order table | **LDN Pulse (healthcare) + LDN AI Lab** text over blurred `ldn-pulse-eye-teal.jpg` | home.md | ⚠ or ✖ switch off |
| **#benefit** "Key benefits for new home buyers / for developers", 3+3 cards | **"Our values."** 4 cards (Be bold and curious · Cultivate happiness · Embrace diversity · Act with integrity) then **"Our approach."** 4 cards (Customer-centric insight · Collaborative partnerships · Strategic innovation · Results-driven design). 4 per group instead of 3 → 4 columns, or 2 rows | about-us.md | ⚠ 4 vs 3 cards layout |
| Benefit sphere changing material | 3D loop changing navy → cyan → ice | — | ⚠ asset |
| (new, optional) testimonials | 5 quotes (College of Law, Campus Living Villages, Holland America Line, Beachfox, NPG) as an extra benefit-style pinned group, or a strip in #demo | home.md | ⚠ include? |
| Partner logos | 15 client logos, as a row in intro or footer | home.md | ⚠ include? |
| **#demo** heading + black circle form | "Let's partner to transform your customer experience." · navy circle form: your name · your email · company name · your message · SUBMIT (cyan) · privacy note | home.md + contact.md | ✔ (form handler ⚠: where should it send?) |
| **Footer** | "Making the complex simple." · 8 links · email/phone/address · Acknowledgement of Country · Instagram/LinkedIn · "NSW Government registered ICT supplier" · © Studio LDN · LDN wordmark in cyan bottom-right | global footer | ✔ ("Made by adelt" credit ✖ removed; the Spain dot map → Sydney/Australia dot map ⚠) |
| EN/ES switch, `/video` page, privacy page | ✖ no language switch · ✖ no video page · privacy page from LDN if they have one | — | ✖ / ⚠ |

## 4. Not covered by this one page

LDN has 13 more pages and 46 posts. Options: (1) one-page only, links go to the live LDN site; (2) also build inner templates (case study, article, service) in the same makedesign style. ⚠ Decision needed.

## 5. Before publishing

The layout, motion and art direction copy makedesign.tech (built by the studio adelt). Using it as practice is fine. A public site should change enough to be its own design, and LDN's text, logos, photos and testimonials need the owner's agreement.
