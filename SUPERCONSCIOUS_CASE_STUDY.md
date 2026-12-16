# superconscious-app.webflow.io — case study + Studio LDN map

Analysed 2026-12-16 at 1440×900. Webflow, GSAP 3.15 (SplitText, ScrollTrigger, InertiaPlugin), Lenis, particles.js, Lottie. Root font-size 1vw (14.4px at 1440), everything in rem.

## Tokens (reference → LDN)
| Reference | Value | LDN version |
|---|---|---|
| page bg | `#0C0B0C` | Night `#07041C` (deeper than LDN ink so glows read) |
| surface | `#1B161E`, `rgba(255,255,255,.06)` cards, `.15` borders | Ink `#050038` tints, same white alphas |
| accent glow | purple `#8F69E0`, `#B9A3FF`, `#EDC5FC` | Signal `#77E3FA`, Ice `#D3F5FE`, blue `#2A5FD8` |
| display | Wix Madefor Display 400–500, −0.04em | Poppins 400–500, −0.04em |
| accent serif | Tiro Kannada *italic* ("Manifest", "Reality") | Instrument Serif *italic* (free, Google) |
| body | Wix Madefor 400 16px | Mulish 300/400 |

## Motion (from page JS)
- Text in: SplitText lines `from {opacity 0, y 50%, blur .2rem}` 1.5s power2.out stagger .2; chars `from {x 6rem, blur .6rem, scale 1.2}` back.out(1.2) stagger .05; at `top 80%`, once.
- Nav link hover: chars roll up (yPercent −100, blur) and a clone rolls in, back.inOut(1.7), stagger .02.
- Hover "inertia wiggle" on buttons/cards: throw with mouse velocity ×10/×20, settle to 0, rotate ±5–10° yoyo.
- About: pinned 3 screens; headline words slide x −20rem + blur + fade (5–40%), top row moves y −24rem (25–70%); paragraph words go blur→sharp line by line (30–65%).
- Lenis smooth scroll. 4s preloader fade on first visit.

## Sections → LDN content
| # | Reference | LDN |
|---|---|---|
| Nav | centred glass pill: icon + 2 links | pill: LDN logo + Work, Services, Contact (char-roll hover) |
| Hero | giant "superconscious", subtitle, phone mockup over particle sphere, starfield, waitlist card bottom-right | giant "studio ldn", "Making the complex simple.", IKEA case image card over a cyan particle sphere, starfield, card bottom-right: "Research, UX & brand studio in Sydney" + Talk to us |
| Geometry (pinned 2 screens) | flower-of-life circles draw on scroll | three circles (Research, UX, Brand) draw and overlap; centre reads "Simple" |
| About (pinned 3 screens) | "Control [icon] Your / Mind [icon] *Manifest* / Your [icon] Reality" blur away, paragraph blurs in | "Human [icon] insight / Making the [icon] *complex* / [icon] simple" → About paragraph |
| How it works | huge "Upgrade Your *Reality*" with floating glass cards | huge "How we *work*" with 4 approach cards + 3 small result/image cards (37%, 23,000, case photo) |
| Features | 4-column grid with mini UI illustrations | 6 services in a 3×2 grid with line illustrations |
| Stack (sticky) | "For Individuals" / "For Business" cards stack | 7 case studies stack (client, title, tags, image) |
| Name | wordmark over purple wave lines | "studio ldn" over cyan contour lines |
| CTA | gradient-border card, phone | "Tell us what's complex." + form button + image |
| Footer | label, big email, socials row, giant wordmark with glow | "Making the complex simple.", info@studioldn.com.au, Instagram / LinkedIn / phone / address, giant "STUDIO LDN", Acknowledgement of Country, NSW supplier |
| — | (none) | 15 client logos in a quiet row after the stack; 5 testimonials as a slow quote row |

## Not copied
Superconscious's text, phone mockups, Lottie files, particle config and fonts (Wix Madefor is replaced by LDN's Poppins). The structure and motion are the reference; a public version should diverge further.
