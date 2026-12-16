# Studio LDN — case study (recreation spec)

Live: https://studioldn.com.au/ · analysed 2026-12-16 at 1440×900 (live DOM + computed styles).
All page text, images and links: [site-content/INDEX.md](site-content/INDEX.md).

## Stack on live

- WordPress + Elementor 3.13 / Elementor Pro (sticky header, popup menu, forms, slides, accordion), Ultimate Addons (post grids, nav menu), jQuery, Slick, Isotope.
- `three.js r134` + `vanta.net` are loaded on every page, but **no canvas is created** (0 canvases, no `VANTA.*` call). Not needed.
- Tracking (do **not** copy, list only): HubSpot (portal 48806085, banner + forms), Microsoft Clarity, GA4 `G-CLVWJ3E8WK`, UA `UA-137495997-3`, custom GA4 `generate_lead` on form submit.
- SEO plugin: All in One SEO.

## Design tokens

### Colours (Elementor global kit)

| Token | Hex | Use |
|---|---|---|
| primary | `#77E3FA` | buttons bg, logo, menu links |
| navy (be3b4e4 / e57c589) | `#050038` | hero, testimonial band, header, footer bg |
| ice (07f119b etc.) | `#D3F5FE` | hero headings on navy |
| ice-2 | `#D6F7FE` | alt light cyan |
| deep purple | `#110925` | — |
| indigo | `#3F45D8` | — |
| orange | `#F55C2C` | accent |
| black (secondary) | `#000000` | headings/text on white |
| text | `#424242` | body |
| grey | `#757575`, `#999999`, `#EEEEEE`, `#F5F5F5` (accent) | muted, lines, surfaces |
| white | `#FFFFFF` | page bg |

### Fonts (Google): **Poppins** 300/400/500/600/700/800, **Mulish** 200/300/500 (+ italic 300)

| Role (Elementor name) | Family | Size / line-height | Weight | Letter-spacing | Transform |
|---|---|---|---|---|---|
| primary (display) | Poppins | 80 / 80 | 800 | -1.9px | — |
| secondary | Poppins | 50 / 60 | 700 | -1px | — |
| text (big heading) | Poppins | 40 / 50 | 800 | -0.5px | — |
| accent (card title) | Poppins | 24 / 30 | 700 | -0.5px | — |
| hero h1 (measured) | Poppins | 62 / 64 | 700 | -1.5px | — |
| h3 on navy (measured) | Poppins | 35 / 44 | 700 | -0.5px | — |
| button | Poppins | 14 / 20 | 600 | 1.5px | lowercase |
| eyebrow / card meta | Poppins | 14 / 24 | 400 | 2px | uppercase |
| small label | Poppins | 14 / 18 | 300 | 1.5px | — |
| body large | Poppins | 18 / 32 | 300 | 0 | — |
| body | Mulish | 16 / 30 | 300 | 0 | — |
| lead | Mulish | 18 / 33 | 500 | — | — |
| quote | Mulish | 18 / 28 italic | 300 | 0 | — |
| intro large | Mulish | 26 / 43 | 200 | 0 | — |
| small body | Mulish | 14 / 20 | 300 | — | — |
| menu/accordion links | Poppins | 40 / 50–55 | 700 | -1px | underline (accordion) |

### Components

- **Button (pill)**: bg `#77E3FA`, text `#000`, radius 30px, padding 15px 30px, Poppins 14/600, 1.5px tracking, lowercase.
- **Text link CTA**: "Explore LDN Pulse →" (plain, arrow).
- **Tags** under case-study cards: small outlined pills, uppercase tiny text.
- Section padding: **120px** all sides at 1440 (hero: 0 120px). Content column ~1200px (1440 − 2×120).
- Header: height 101px (logo 120×49), navy, **sticky top** on all devices, right side "☰ menu" toggles a full-screen popup (Elementor popup 1548).

### Motion

- Elementor entrance animations: `slideInLeft` (hero heading), `slideInUp` (most blocks), triggered on scroll into view. Default Elementor duration ≈ 1.25s (`animated` class) — **confirm with a 10 fps recording**.
- Header: sticky with background motion-fx opacity (effectively no visible change, 100→100).
- Case-study image hover: `transform: scale(1.02)` over `.8s ease`.
- Accordion (services): + / − icons, one open at a time.
- Testimonials: Elementor slides (Slick), auto-rotating — timing needs recording.

## Homepage sections (1440 wide, top offsets)

| # | y / h | Background | Content |
|---|---|---|---|
| 0 | 0 / 101 | navy | Header: LDN logo (cyan) left · "☰ menu" right |
| 1 | 101 / 540 | navy `#050038` | H1 "Making the complex simple." in `#D3F5FE` 62px, slideInLeft |
| 2 | 641 / 449 | navy | H3 35px intro: "Combining human creativity with insight-led research…" |
| 3 | 1090 / 716 | white | "Our wonderful partnerships. Helping brands grow since 2018." + logo grid 5 cols × 3 rows (gap 56/64, cell h 96, logos greyscale/black via filter; 2 cols on mobile) |
| 4 | 1806 / 3682 | white | Featured case study full-width 16:9 (IKEA) then 2-col grid of 6 case cards: image, title 24px centered, client uppercase 14px, tag pills; button "our work" |
| 5 | 5722 / 869 | white | Services accordion: 5 items, 40px bold underlined titles, + / −; button "our services" |
| 6 | 6592 / 660 | navy | Testimonial slider: large bold quote (≈35px, `#D3F5FE`), attribution small uppercase cyan; 5 slides (College of Law, Campus Living Villages, Holland America Line, Beachfox, National Property Group) |
| 7 | 7252 / 777 | white | "LDN PULSE" eyebrow · "Healthcare deserves better." · 2 paragraphs · "Explore LDN Pulse →" + image (ldn-pulse-eye-teal.jpg) |
| 8 | 8028 / 474 | white | LDN AI Lab paragraph (26px Mulish-ish large) + button "explore Ai lab", divider line |
| 9 | 8503 / 1958 | white | "News & insights." 1 large featured post + 3 posts |
| 10 | 10461 / 336 | white | CTA "Let's partner to transform your customer experience" + "contact us" |
| 11 | footer | navy | Nav (8 links, bold underlined), phone/email/address, LDN logo, Acknowledgement of Country, Instagram/LinkedIn icons, "NSW Government registered ICT supplier", © LDN 2023 |

## Other page templates

- **Pages (13)**: About, Our Work (case grid), Our Services + 5 service pages, Brand Research, LDN AI Lab, Healthcare (LDN Pulse), News & insights (post grid), Contact (form + details). Each page's content and order is in `site-content/pages/*.md`.
- **Case study post template**: client eyebrow · H2 title · service tag list · intro · 3 stats (big number + label) · hero image · The situation / The objective / The approach (sub-steps) / The result · image gallery · "Case studies." related cards.
- **Article post template**: title, date, body (headings, paragraphs, images), related posts.
- **Contact form** (Elementor form → HubSpot collected): Name* · Email* (placeholder `email@email.com`) · Company ("Who shall we look up?") · Message* ("A few words goes a long way") · SUBMIT.

## Still needs recordings (Phase 1)

1. Full-screen **menu popup** open/close (didn't open in the automated browser) — animation and layout.
2. Entrance animation timing at 10 fps (hero, cards).
3. Testimonial slider: autoplay speed, transition, dots/arrows.
4. Mobile (390) and tablet (768) layouts of each page — numbers above are 1440 only.
5. Hover states: buttons, nav links, cards, accordion.

## Rights before publishing

All text, client logos, case-study photos, testimonials and the Studio LDN name/logo belong to Studio LDN and its clients. Fine for a private practice build; before anything goes public they must be replaced or licensed (or the owner must have agreed).
