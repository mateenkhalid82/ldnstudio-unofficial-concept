# Studio LDN — unofficial concept

An unofficial redesign concept for [studioldn.com.au](https://studioldn.com.au/), built as a design study. Not affiliated with or endorsed by Studio LDN; all Studio LDN names, text, logos, client logos, photos and testimonials belong to Studio LDN and its clients.

**Concept, "complex → simple":** one WebGL contour orb travels down the page and resolves from a tangled topographic globe into a single clean disc, where the contact form lives. The menu and footer repeat the motif with contour rings and lines. See [DESIGN_NOTES.md](DESIGN_NOTES.md).

## Run locally

```
python -m http.server 5173 -d web
```

Then open http://localhost:5173.

## Stack
Plain HTML/CSS/JS · GSAP + ScrollTrigger · Lenis · Three.js (orb) · SVG (contours). No build step.

## Notes
- Images load from studioldn.com.au; the contact form validates but sends nothing yet.
- `CASE_STUDY.md`, `MAKEDESIGN_CASE_STUDY.md` and `CONTENT_MAP.md` are the analysis that led to the design.
