import { gsap } from "../../lib/gsap";

/** Fade-and-rise for every `.rv` inside `scope` as it scrolls in (rewinds when scrolled back above). */
export function revealIn(scope: HTMLElement) {
  gsap.utils.toArray<HTMLElement>(".rv", scope).forEach((el) =>
    gsap.from(el, {
      y: 44,
      autoAlpha: 0,
      duration: 1.1,
      ease: "expo.out",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none reverse",
      },
    }),
  );
}

/** Headings built with <Rise>: words rise out of their masks one after another. */
export function riseIn(scope: HTMLElement) {
  gsap.utils.toArray<HTMLElement>(".rise", scope).forEach((h) =>
    gsap.from(h.querySelectorAll(".rise-w"), {
      yPercent: 115,
      rotate: 3,
      duration: 1.2,
      stagger: 0.05,
      ease: "expo.out",
      scrollTrigger: {
        trigger: h,
        start: "top 85%",
        toggleActions: "play none none reverse",
      },
    }),
  );
}

/** Count-up on scroll for every `[data-count]` inside `scope` (final value is the server-rendered text). */
export function countIn(scope: HTMLElement) {
  gsap.utils.toArray<HTMLElement>("[data-count]", scope).forEach((el) => {
    const end = Number(el.dataset.count);
    const pad = Number(el.dataset.pad ?? 2);
    const o = { v: 0 };
    gsap.to(o, {
      v: end,
      duration: 1.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
      onUpdate: () =>
        void (el.textContent = String(Math.round(o.v)).padStart(pad, "0")),
    });
  });
}

/** Scroll setting for reveals that replay: they play coming in and rewind when scrolled back above. */
export const REPLAY = "play none none reverse";

/**
 * Sections glide into place with the scroll: the content of every section after the first
 * (the hero) starts a little lower and settles as the section's top travels up the screen,
 * tied to the scroll position, so it moves both ways, smoothly. data-glide="off" opts out.
 */
export function glideSections(scope: HTMLElement) {
  const sections = gsap.utils.toArray<HTMLElement>("section", scope).filter(
    (s) => s.parentElement?.closest("section") === null && s.dataset.glide !== "off",
  );
  sections.slice(1).forEach((s) => {
    const parts = [...s.children].filter(
      (c) => getComputedStyle(c).position !== "absolute",
    );
    if (!parts.length) return;
    gsap.fromTo(
      parts,
      { y: 60 },
      {
        y: 0,
        ease: "none",
        scrollTrigger: { trigger: s, start: "top bottom", end: "top 45%", scrub: 0.9 },
      },
    );
  });
}
