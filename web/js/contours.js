/* Contour lines, the page's motif in 2D. Draws topographic rings (menu) or lines (footer) into an SVG.
   `amp` 1 = complex (wobbly), 0 = simple (perfect circles / straight lines). Animates only while visible. */
window.Contours = (() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NS = "http://www.w3.org/2000/svg";
  // smooth, periodic "terrain" made of a few sines; i = line index, t = time
  const wave = (a, i, t) => Math.sin(3 * a + i * 0.7 + t) * 0.5 + Math.sin(5 * a - i * 0.35 + t * 1.3) * 0.3 + Math.sin(2 * a + i * 1.1 - t * 0.7) * 0.4;

  function create(host, { kind, count, gap, inset = 0 }) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", `contours contours--${kind}`);
    const paths = Array.from({ length: count }, (_, i) => {
      const p = document.createElementNS(NS, "path");
      p.style.opacity = String(kind === "rings" ? 0.75 - i * (0.55 / count) : 0.25 + 0.6 * (i / count));
      svg.append(p);
      return p;
    });
    host.append(svg);

    const c = { amp: 1, pointer: null, visible: false, w: 0, h: 0 };
    const size = () => { c.w = host.clientWidth; c.h = host.clientHeight; svg.setAttribute("viewBox", `0 0 ${c.w} ${c.h}`); };
    new ResizeObserver(size).observe(host);
    size();

    c.draw = (t = 0) => {
      const { w, h, amp } = c;
      paths.forEach((p, i) => {
        let d = "";
        if (kind === "rings") {
          const cx = w / 2, cy = h / 2, r0 = Math.min(w, h) * 0.12 + i * gap;
          for (let k = 0; k <= 96; k++) {
            const a = (k / 96) * Math.PI * 2;
            const r = r0 + amp * gap * 0.9 * wave(a, i, t);
            d += `${k ? "L" : "M"}${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
          }
          d += "Z";
        } else {
          const y0 = inset + i * gap;
          for (let x = 0; x <= w + 12; x += 12) {
            let y = y0 + amp * gap * 1.4 * wave(x / w * Math.PI * 2, i, t);
            if (c.pointer) { // lines part around the cursor
              const dx = x - c.pointer.x, dy = y0 - c.pointer.y;
              y += Math.sign(dy || 1) * 38 * Math.exp(-(dx * dx + dy * dy) / 9000);
            }
            d += `${x ? "L" : "M"}${x},${y.toFixed(1)}`;
          }
        }
        p.setAttribute("d", d);
      });
    };

    if (kind === "lines") {
      host.addEventListener("pointermove", (e) => { const r = host.getBoundingClientRect(); c.pointer = { x: e.clientX - r.left, y: e.clientY - r.top }; });
      host.addEventListener("pointerleave", () => (c.pointer = null));
    }
    new IntersectionObserver(([e]) => (c.visible = e.isIntersecting)).observe(host);
    c.draw(0);
    return c;
  }

  const all = [];
  const add = (host, opts) => { const c = create(host, opts); all.push(c); return c; };
  if (!reduce) {
    const start = performance.now();
    const loop = (now) => {
      const t = (now - start) / 4000;
      for (const c of all) if (c.visible) c.draw(t);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  return { add, reduce };
})();
