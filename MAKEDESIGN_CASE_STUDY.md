# makedesign.tech — case study (layout/motion template)

Live: https://makedesign.tech/ · analysed 2026-12-16 at 1440×900. Raw HTML + text dump: [reference-makedesign/](reference-makedesign/content-home.md).
One long single page (17,280 px at 1440) + `/video` + `/privacy-policy`, EN/ES.

## Stack

- Webflow (IX2 interactions: 49 `data-w-id` elements drive the scroll-linked moves), jQuery.
- GSAP 3.15 + ScrollTrigger + SplitText + CustomEase, `split-type`, **Lenis** smooth scroll (default options).
- Media: 3D spheres are **looping autoplay MP4s** (Webflow background videos) + 2 Lottie files + WebP stills. Not WebGL.

## Design tokens

| Token | Value | Notes |
|---|---|---|
| `--yellow` | `#F9C518` | accent: buttons, hero panel, active states |
| `--black` | `#282828` | nav bg, cards |
| `--0c0a0b` | `#0C0A0B` | dark sections |
| page bg | `#FFFFFF`, preloader `#FBFAF8` | |
| light gradient | `#E9E4D5 → #FFFEFD 94%` | hero bg |
| dark gradient | `#282828 → #0C0A0B` | footer |
| grey gradient | `#FFFFFF → #BFBFBF` | benefits / demo bg |
| white text muted | `rgba(255,255,255,.6)` / `.2` | |
| radius | 4–5px | buttons, cards (sharp, not pills) |
| glass | `backdrop-filter: blur(20px)` / `8px` / `10px` | benefit cards, price list |
| page side padding | `--global-padding-web: 1.25em` (20px), mobile `1em` | |

**Sizing is fluid**: body font-size ≈ `1.111vw` (16px at 1440) and everything is in `em`, so the whole layout scales with viewport width. Recreate with `html{font-size:calc(100vw/90)}` on desktop (check tablet/mobile breakpoints 991/767/479).

### Type (at 1440)

| Class | Font | Size / LH | Case |
|---|---|---|---|
| nav menu links | Neue Haas 400 | 77 / 78 | UPPER |
| hero word (`text-75-caps`) | Neue Haas | 75 / 90 | UPPER |
| section heading (`text-52-regular`) | Neue Haas | 52 / 52 | UPPER |
| `text-42-regular` | Neue Haas | 42 / 50 | UPPER |
| hero h1 | Neue Haas | 37 / 40 | UPPER |
| `text-32-caps` (benefit titles) | Neue Haas | 32 / 32 | — |
| `text-30` card titles | Neue Haas | 21–30 / 24–36 | UPPER |
| body `text-24` | Neue Haas | 24 / 27 | — |
| `text-16` / `text-14` | Neue Haas | 16/19, 14/16.4 | — |
| buttons, labels, preloader counter | **Led Counter** (LED pixel font) | 18 / 18 (buttons), 10–16 labels | UPPER |

Fonts are commercial/licensed (Neue Haas Grotesk; Led Counter) — **cannot be copied**. See CONTENT_MAP.md for replacements.

### Button
`BOOK A DEMO`: bg yellow, text `#282828`, radius 4.5px, padding ≈ 7px 18px 5px, Led Counter 18px uppercase. Dark variant (`WATCH A VIDEO`): bg `#282828`, white text, ▶ icon.

## Motion

| What | Settings (from page JS) |
|---|---|
| Preloader | full-screen `#FBFAF8`, counter 0→100 bottom-left (grey, large) + progress bar, **4 s**, CustomEase `M0,0,C0,0,0.13,0.34,0.238,0.442,0.305,0.506,0.322,0.514,0.396,0.54,0.478,0.568,0.468,0.56,0.522,0.584,0.572,0.606,0.61,0.719,0.714,0.826,0.798,0.912,1,1,1,1`; on complete it clicks `.trigger` (Webflow IX2 reveal of the hero) |
| Text reveal (`[text-split]`, `[text-split-delay=N]`) | SplitType lines/words/chars; chars `opacity 0→1`, **0.4 s, power2.out, stagger 0.02 from "random"**; plays at `top 60%`, resets on `onLeaveBack` past `top bottom` |
| Smooth scroll | Lenis defaults; `[data-lenis-stop]`/`[data-lenis-start]` stop/start it when menu/modal opens |
| Sticky "camera" sections | `position:sticky; top:0; height:100vh` inside tall parents (see section table); Webflow IX2 scroll interactions move cards horizontally/fade them as you scroll |
| Hover/click | room/plan tab buttons swap background images (`.active-tab`); price hotspots "+ MORE" |

## Sections (1440)

| # | id | Parent height (scroll length) | Sticky inner | What it is |
|---|---|---|---|---|
| 0 | preloader | fixed 100vh | — | counter 0→100, 4 s |
| 1 | nav | fixed, 61px, `#282828` | — | wordmark left · EN/ES · yellow "BOOK A DEMO" · yellow square menu (☰) button. Menu = full-screen dark overlay, 4 huge links (77px), email + city, demo form |
| 2 | `#hero` | 900 | — | light beige gradient; crosshair grid lines; 3D sphere (video) centre; three words **DESIGN / ESTIMATE / SHOP** (75px) around it with LED labels; yellow panel bottom-right: H1 "A next-gen digital tool for real estate developers." + 3 square-bullet items + 2 buttons |
| 3 | `#intro` | 2700 (3 screens) | `.section.linear` 900 | dark; big gold 3D sphere video; heading 52px left "3-IN-1 SOLUTION FOR REAL ESTATE PROJECTS." + 24px paragraph right; chars reveal |
| 4 | `#design` | 10125 (11.25 screens) | `.nav-sidebar` 900 (left column ~100px: medallion video + chapter links DESIGN / ESTIMATE / SHOP, active one in the medallion) | 4 chapters, each a sticky "camera" with a 52px heading top-left and a **horizontal strip of bento cards** that slides left as you scroll: (a) Real world, real data — 6 cards, 2700 · (b) Limitless interior customization — 7 cards + full-bleed photo, 4050 · (c) Instant project estimation — full-bleed room photo with "+ MORE" hotspots and price list panel, 2250 · (d) Furniture purchase — blurred photo + glass order-list table, 1125 |
| 5 | `#benefit` | 6750 (7.5 screens) | `.camera-benefit` 900 | grey gradient, 3 vertical column lines; heading top-left "KEY BENEFITS FOR NEW HOME BUYERS" (word "FOR" grey) then swaps to "…FOR REAL ESTATE DEVELOPERS"; centre sphere video changes material (stone → gold → wood → stone); 3+3 glass cards (title 32px + 16px text) rise up through the columns |
| 6 | `#demo` | 3150 | container 900 | grey; heading "MAXIMIZE THE POTENTIAL / OF YOUR REAL ESTATE PROJECTS" top-left, "WITH OUR 3-IN-1 SOLUTION." bottom-right; giant black circle in centre containing form (Name, Company, E-mail, yellow SUBMIT, privacy note), dotted-globe and ring graphics around |
| 7 | `#footer` | 900 | — | dark gradient; "3-IN-1 TOOL FOR REAL ESTATE DEVELOPERS." top-left; links Design/Estimate/Shop/Benefits; dotted map of Spain; email + city; three spheres bottom-left; wordmark bottom-right in yellow; "Made by adelt" credit |

## Needs a recording (Phase 1)

The Webflow IX2 scroll interactions (card strips sliding, benefit cards rising, sphere swaps, hero intro after preloader, menu open) are stored in Webflow's JS, not readable as simple settings. Record at 1440 and 390, scrolling slowly through #design and #benefit, and open/close the menu, so timings can be counted at 10 fps.
