/* Studio LDN — dark concept motion (after superconscious-app.webflow.io): blur-in text, char-roll links,
   hover wiggle, pinned about section, drawing circles, stacking case cards, starfield. */
(() => {
  const html = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const motion = window.gsap && window.ScrollTrigger && window.SplitType && !reduce;
  if (motion) html.classList.add("js");

  /* ---------- Form: validates, no backend yet ---------- */
  const form = document.querySelector(".form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    form.querySelectorAll("[required]").forEach((f) => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.setAttribute("aria-invalid", String(bad));
      if (bad && ok) { f.focus(); ok = false; }
    });
    if (!ok) return;
    // shortcut: nothing is sent yet; wire a form handler (Formspree, API route) before launch
    form.reset();
    form.querySelector(".form__ok").hidden = false;
  });

  /* ---------- Starfield (drawn once when motion is reduced) ---------- */
  const cv = document.querySelector(".stars");
  const ctx = cv.getContext("2d");
  let stars = [];
  const sizeStars = () => {
    cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio;
    stars = Array.from({ length: Math.round((innerWidth * innerHeight) / 9000) }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.1 + 0.2, p: Math.random() * 6.28, d: Math.random() * 0.4 + 0.1,
    }));
  };
  const drawStars = (t) => {
    ctx.clearRect(0, 0, cv.width, cv.height);
    const off = (scrollY * 0.05) % innerHeight;
    for (const s of stars) {
      const a = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 0.0015 + s.p));
      const y = ((s.y * innerHeight - off * s.d * 4) % innerHeight + innerHeight) % innerHeight;
      ctx.globalAlpha = a;
      ctx.fillStyle = "#d3f5fe";
      ctx.beginPath();
      ctx.arc(s.x * cv.width, y * devicePixelRatio, s.r * devicePixelRatio, 0, 6.283);
      ctx.fill();
    }
  };
  sizeStars();
  addEventListener("resize", sizeStars);
  drawStars(0);
  if (!reduce) { const loop = (t) => { drawStars(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }

  /* ---------- Contour waves behind the wordmark ---------- */
  const wavesHost = document.querySelector(".name__waves");
  if (window.Contours) Contours.add(wavesHost, { kind: "lines", count: 34, gap: Math.max(14, innerHeight / 40), inset: innerHeight * 0.08 });

  if (!motion) return; // everything shows in its final state
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scroll ---------- */
  const lenis = window.Lenis && new Lenis();
  if (lenis) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach((a) =>
      a.addEventListener("click", (e) => { const t = document.querySelector(a.getAttribute("href")); if (t) { e.preventDefault(); lenis.scrollTo(t); } })
    );
  }

  /* ---------- Text in: lines rise from blur, chars slide in from the right ---------- */
  const presets = {
    lines: { from: { opacity: 0, yPercent: 50, filter: "blur(4px)" }, to: { opacity: 1, yPercent: 0, filter: "blur(0px)", duration: 1.5, ease: "power2.out", stagger: 0.2 } },
    chars: { from: { opacity: 0, x: "6rem", filter: "blur(9px)", scale: 1.2 }, to: { opacity: 1, x: 0, filter: "blur(0px)", scale: 1, duration: 1.5, ease: "back.out(1.2)", stagger: 0.05 } },
  };
  document.querySelectorAll("[data-split]").forEach((el) => {
    const kind = el.dataset.split;
    const split = new SplitType(el, { types: kind === "chars" ? "words,chars" : "lines" });
    const targets = kind === "chars" ? split.chars : split.lines;
    gsap.set(targets, presets[kind].from);
    gsap.set(el, { visibility: "visible" });
    const play = () => gsap.to(targets, presets[kind].to);
    if (el.closest(".hero")) gsap.delayedCall(el.classList.contains("hero__sub") ? 0.9 : 0.2, play);
    else ScrollTrigger.create({ trigger: el, start: "top 80%", once: true, onEnter: play });
  });
  gsap.from(".chip", { scale: 0.6, opacity: 0, filter: "blur(8px)", duration: 1.4, ease: "back.out(1.6)", stagger: 0.12, delay: 0.9 });
  gsap.from(".hero__cta", { y: 40, opacity: 0, duration: 1.2, ease: "expo.out", delay: 1.2 });
  gsap.from(".nav", { y: -40, opacity: 0, duration: 1.2, ease: "expo.out", delay: 0.3 });

  /* ---------- Links: characters roll up, a copy rolls in ---------- */
  document.querySelectorAll(".roll").forEach((link) => {
    const a = new SplitType(link.querySelector(".roll__a"), { types: "chars" }).chars;
    const b = new SplitType(link.querySelector(".roll__b"), { types: "chars" }).chars;
    gsap.set(b, { yPercent: 100, opacity: 0, filter: "blur(3px)" });
    const tl = gsap.timeline({ paused: true })
      .to(a, { yPercent: -100, opacity: 0, filter: "blur(3px)", stagger: 0.02, duration: 0.5, ease: "back.inOut(1.7)" }, 0)
      .to(b, { yPercent: 0, opacity: 1, filter: "blur(0px)", stagger: 0.02, duration: 0.5, ease: "back.inOut(1.7)" }, 0.1);
    link.addEventListener("mouseenter", () => tl.play());
    link.addEventListener("mouseleave", () => tl.reverse());
  });

  /* ---------- Hover wiggle: thrown by the mouse's speed, settles back ---------- */
  let px = 0, py = 0, vx = 0, vy = 0;
  addEventListener("mousemove", (e) => { vx = e.clientX - px; vy = e.clientY - py; px = e.clientX; py = e.clientY; });
  document.querySelectorAll("[data-wiggle]").forEach((el) =>
    el.addEventListener("mouseenter", () => {
      const k = el.classList.contains("hw") ? 3 : 1.5;
      gsap.timeline()
        .to(el, { x: gsap.utils.clamp(-40, 40, vx * k), y: gsap.utils.clamp(-40, 40, vy * k), duration: 0.25, ease: "power2.out" })
        .to(el, { x: 0, y: 0, duration: 1, ease: "elastic.out(1, 0.4)" })
        .fromTo(el, { rotate: 0 }, { rotate: (Math.random() - 0.5) * (k * 5), duration: 0.4, yoyo: true, repeat: 1, ease: "power1.inOut" }, 0);
    })
  );

  /* ---------- Geometry: Research, UX and Brand draw in and meet at "Simple" ---------- */
  const circles = document.querySelectorAll(".geo__c");
  circles.forEach((c) => { const L = c.getTotalLength(); gsap.set(c, { strokeDasharray: L, strokeDashoffset: L }); });
  gsap.set([".geo__lbl", ".geo__mid"], { opacity: 0 });
  gsap.set(".geo__core", { opacity: 0, scale: 0 });
  gsap.timeline({ scrollTrigger: { trigger: ".geo", start: "top top", end: "bottom bottom", scrub: true } })
    .to(circles, { strokeDashoffset: 0, stagger: 0.25, ease: "none", duration: 1 })
    .to(".geo__lbl", { opacity: 1, stagger: 0.15, duration: 0.3 }, 0.5)
    .to(".geo__core", { opacity: 1, scale: 1, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2)" }, 1.2)
    .to(".geo__mid", { opacity: 1, duration: 0.2 }, 1.4);

  const mm = gsap.matchMedia();
  mm.add("(min-width: 768px)", () => {
    /* ---------- About: headline words drift left and blur away, paragraph comes into focus ---------- */
    const about = document.querySelector(".about");
    const H = () => about.offsetHeight;
    gsap.fromTo("[data-about-move]", { x: 0, opacity: 1, filter: "blur(0px)" }, {
      x: "-20rem", opacity: 0, filter: "blur(10px)", stagger: 0.1, ease: "power1.inOut",
      scrollTrigger: { trigger: about, start: () => `top+=${H() * 0.05} top`, end: () => `top+=${H() * 0.4} top`, scrub: true, invalidateOnRefresh: true },
    });
    const para = document.querySelector("[data-words]");
    para.innerHTML = para.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
    gsap.to(para.querySelectorAll(".w"), {
      opacity: 1, filter: "blur(0px)", translate: "0 0", stagger: 0.05, ease: "power1.out",
      scrollTrigger: { trigger: about, start: () => `top+=${H() * 0.3} top`, end: () => `top+=${H() * 0.65} top`, scrub: true, invalidateOnRefresh: true },
    });

    /* ---------- How we work: cards drift at their own speeds around the title ---------- */
    document.querySelectorAll(".hw").forEach((c, i) =>
      gsap.fromTo(c, { yPercent: 60 + (i % 3) * 40 }, { yPercent: -60 - (i % 4) * 30, ease: "none", scrollTrigger: { trigger: ".how", start: "top bottom", end: "bottom top", scrub: true } })
    );
    gsap.fromTo(".how__title", { scale: 0.85 }, { scale: 1.05, ease: "none", scrollTrigger: { trigger: ".how", start: "top bottom", end: "bottom top", scrub: true } });

    /* ---------- Case stack: each card recedes as the next one arrives ---------- */
    const cases = [...document.querySelectorAll(".case")];
    cases.slice(0, -1).forEach((c, i) =>
      gsap.to(c, { scale: 0.9, opacity: 0.35, filter: "blur(2px)", ease: "none", scrollTrigger: { trigger: cases[i + 1], start: "top bottom", end: "top 12%", scrub: true } })
    );
  });

  /* ---------- Footer: the name rises letter by letter ---------- */
  const giant = new SplitType(".footer__giant", { types: "chars" }).chars;
  gsap.from(giant, { yPercent: 100, opacity: 0, filter: "blur(8px)", stagger: 0.04, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: ".footer__giant", start: "top 95%" } });

  addEventListener("load", () => ScrollTrigger.refresh());
})();
