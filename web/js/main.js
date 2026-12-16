/* Studio LDN — interaction and the scroll story. One load moment; the rest is driven by scrolling.
   Publishes window.ldnOrb for orb3d.js: boot (0→1 on load) and the anchor-to-anchor segments. */
(() => {
  const html = document.documentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = window.gsap && window.ScrollTrigger;
  const motion = hasGsap && !reduce;
  const orb = (window.ldnOrb = { boot: motion ? 0 : 1, segments: [] });
  if (motion) html.classList.add("motion");

  /* ---------- Menu ---------- */
  const menuBtn = document.querySelector(".nav__menu-btn");
  const menu = document.getElementById("menu");
  let lenis;
  // Contour rings behind the links: tangled at rest, perfect circles while you point at a link
  const rings = window.Contours?.add(menu.querySelector(".menu__rings"), { kind: "rings", count: 14, gap: 24 });
  const setAmp = (amp) => {
    if (!rings) return;
    if (motion) gsap.to(rings, { amp, duration: amp ? 1.4 : 0.9, ease: "power3.out", overwrite: true });
    else { rings.amp = amp; rings.draw(0); }
  };
  menu.querySelectorAll(".menu__links a").forEach((a) => {
    ["pointerenter", "focus"].forEach((ev) => a.addEventListener(ev, () => setAmp(0)));
    ["pointerleave", "blur"].forEach((ev) => a.addEventListener(ev, () => setAmp(1)));
  });

  // The menu opens as a circle growing out of the menu button, the page's closing shape
  const circleFromButton = (r) => {
    const b = menuBtn.getBoundingClientRect();
    return `circle(${r} at ${b.left + b.width / 2}px ${b.top + b.height / 2}px)`;
  };
  const setMenu = (open) => {
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
    lenis && (open ? lenis.stop() : lenis.start());
    if (open) {
      menu.hidden = false;
      menu.querySelector("a").focus({ preventScroll: true });
      if (!motion) return;
      gsap.fromTo(menu, { clipPath: circleFromButton("0px") }, { clipPath: circleFromButton("150vmax"), duration: 1.1, ease: "power3.inOut" });
      gsap.fromTo(".menu__links a", { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.04, delay: 0.35 });
      if (rings) gsap.fromTo(rings, { amp: 2.5 }, { amp: 1, duration: 2, ease: "power3.out" });
    } else if (motion) {
      gsap.to(menu, { clipPath: circleFromButton("0px"), duration: 0.7, ease: "power3.inOut", onComplete: () => (menu.hidden = true) });
    } else menu.hidden = true;
  };
  menuBtn.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => e.key === "Escape" && !menu.hidden && (setMenu(false), menuBtn.focus()));

  /* ---------- Result hotspots (click for touch/keyboard; hover in CSS) ---------- */
  document.querySelectorAll(".hotspot__btn").forEach((b) =>
    b.addEventListener("click", () => b.setAttribute("aria-expanded", String(b.getAttribute("aria-expanded") !== "true")))
  );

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

  /* ---------- Footer: contour lines that flatten as you reach the end ---------- */
  const lines = window.Contours?.add(document.querySelector(".footer__lines"), { kind: "lines", count: 16, gap: 13, inset: 24 });

  if (!motion) return; // everything is visible in its final state
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- Smooth scroll ---------- */
  if (window.Lenis) {
    lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach((a) =>
      a.addEventListener("click", (e) => {
        const target = document.querySelector(a.getAttribute("href"));
        if (target) { e.preventDefault(); lenis.scrollTo(target); }
      })
    );
  }

  /* ---------- The load moment: the orb unfolds into complexity, the headline rises ---------- */
  const desktop = matchMedia("(min-width: 768px)").matches;
  gsap.timeline({ defaults: { ease: "expo.out" } })
    .from(".nav", { yPercent: -100, duration: 1 }, 0.1)
    .from(".hero__grid .v", { scaleY: 0, transformOrigin: "top", duration: 1.6, ease: "power3.inOut" }, 0)
    .from(".hero__grid .h", { scaleX: 0, transformOrigin: "left", duration: 1.6, ease: "power3.inOut" }, 0.1)
    .to(orb, { boot: 1, duration: 2.6, ease: "power2.inOut" }, 0.2)
    .from(".hero__word", { yPercent: 40, opacity: 0, duration: 1.4, stagger: 0.12 }, 0.5)
    .from(".hero__panel", desktop ? { yPercent: 100, duration: 1.3, ease: "power4.out" } : { y: 40, opacity: 0, duration: 1 }, 0.7)
    .from(".hero__title .ln > span", { yPercent: 110, duration: 1.2, stagger: 0.1 }, 1.0)
    .from([".hero__text", ".hero__btns"], { y: 16, opacity: 0, duration: 1, stagger: 0.1 }, 1.3);

  /* ---------- Intro: words come into focus as you read ---------- */
  const scrub = document.querySelector("[data-scrub]");
  scrub.innerHTML = scrub.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");

  /* ---------- Nav hides on the way down, returns on the way up ---------- */
  const nav = document.querySelector(".nav");
  ScrollTrigger.create({
    start: 120,
    onUpdate: (self) => nav.classList.toggle("is-hidden", self.direction === 1 && menu.hidden),
    onLeaveBack: () => nav.classList.remove("is-hidden"),
  });

  if (lines) gsap.fromTo(lines, { amp: 1.3 }, { amp: 0, ease: "none", scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true } });

  const mm = gsap.matchMedia();

  mm.add("(max-width: 767px)", () => {
    gsap.to(scrub.querySelectorAll(".w"), { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: scrub, start: "top 85%", end: "bottom 45%", scrub: true } });
  });

  mm.add("(min-width: 768px)", () => {
    // Page colour: ink while the intro is on screen, ice elsewhere
    ScrollTrigger.create({ trigger: ".intro", start: "top 55%", end: "bottom 45%", toggleClass: { targets: document.body, className: "is-ink" } });
    gsap.to(scrub.querySelectorAll(".w"), { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: ".intro", start: "top top", end: "bottom bottom", scrub: true } });

    // The orb's journey: anchor → anchor, losing complexity on the way
    const segment = (a, b, c0, c1, trigger, start, end) => {
      const seg = { a, b, c0, c1, start: Infinity, end: Infinity };
      orb.segments.push(seg);
      ScrollTrigger.create({ trigger, start, end, onRefresh: (self) => { seg.start = self.start; seg.end = self.end; } });
    };
    segment("hero", "intro", 1, 0.75, ".intro", "top bottom", "top top");
    segment("intro", "benefit", 0.75, 0.45, ".benefit", "top bottom", "top top");
    segment("benefit", "benefit", 0.45, 0.2, ".benefit", "top top", "bottom bottom");
    segment("benefit", "contact", 0.2, 0, ".contact", "top bottom", "top top");
    // The form appears only once the orb has resolved into its circle
    gsap.fromTo(".form", { opacity: 0, y: 20 }, { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: ".contact", start: "top 15%", end: "top -10%", scrub: true } });

    // Horizontal strips: parent height = overflow + one screen; strip moves left with scroll
    document.querySelectorAll(".chapter").forEach((ch) => {
      const strip = ch.querySelector(".strip");
      if (!strip) { ch.style.height = "180vh"; return; }
      const dist = () => Math.max(0, strip.scrollWidth - ch.clientWidth);
      ch.style.height = `calc(100vh + ${dist()}px)`;
      gsap.to(strip, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: ch, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true, onRefresh: () => (ch.style.height = `calc(100vh + ${dist()}px)`) } });
    });

    // Side index follows the chapter in view
    document.querySelectorAll(".chapter").forEach((ch) =>
      ScrollTrigger.create({
        trigger: ch, start: "top center", end: "bottom center",
        onToggle: ({ isActive }) => isActive && document.querySelectorAll(".side a").forEach((a) => a.classList.toggle("is-active", a.dataset.chapter === ch.dataset.chapter)),
      })
    );

    // Values, approach, quotes: cards rise past the orb, one column at a time
    document.querySelectorAll(".benefit__group").forEach((g) =>
      gsap.fromTo(g.querySelectorAll(".bcard"), { y: () => innerHeight }, {
        y: (i) => -i * innerHeight * 0.1, ease: "none", stagger: 0.15,
        scrollTrigger: { trigger: g, start: "top top", end: "bottom bottom", scrub: true, invalidateOnRefresh: true },
      })
    );
  });

  addEventListener("load", () => ScrollTrigger.refresh());
})();
