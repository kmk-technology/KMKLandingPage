import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "../../lib/gsap";
import { useLang } from "../../i18n/context";
import Approach from "./Approach";
import Build from "./Build";
import Closing from "./Closing";
import Hero from "./Hero";
import Pillars from "./Pillars";
import { countIn, glideSections, REPLAY } from "./reveal";
import Showcase from "./Showcase";
import Trust from "./Trust";

/*
 * Home, laid out section by section in the manner of docker.com: dark opening, "why KMK" cells,
 * the accordion with dark cards, the blue band of figures and clients, how we work, the
 * products carousel and the closing call to action. Motion is calm: things fade up as they
 * arrive, figures count up, line drawings draw in.
 */
export default function HomePage() {
  const root = useRef<HTMLDivElement>(null);
  const { lang } = useLang();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const el = root.current!;
        gsap.utils.toArray<HTMLElement>(".fade", el).forEach((n) =>
          gsap.from(n, {
            y: 24,
            opacity: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: n, start: "top 90%", toggleActions: REPLAY },
          }),
        );
        gsap.utils.toArray<HTMLElement>(".fade-group", el).forEach((g) =>
          gsap.from(g.children, {
            y: 40,
            opacity: 0,
            duration: 1.1,
            stagger: 0.08,
            ease: "expo.out",
            scrollTrigger: { trigger: g, start: "top 88%", toggleActions: REPLAY },
          }),
        );
        gsap.utils.toArray<SVGPathElement>(".build-art .draw", el).forEach((p) =>
          gsap.fromTo(
            p,
            { strokeDasharray: 1, strokeDashoffset: 1 },
            {
              strokeDashoffset: 0,
              duration: 1.8,
              ease: "power2.inOut",
              scrollTrigger: { trigger: ".build-art", start: "top 80%", once: true },
            },
          ),
        );
        glideSections(el);
        countIn(el);
      });
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  return (
    <div ref={root}>
      <Hero />
      <Pillars />
      <Approach />
      <Trust />
      <Build />
      <Showcase />
      <Closing />
    </div>
  );
}
