import { useEffect, useState } from "react";
import type { Client } from "../../content/site";
import { prefersReducedMotion } from "../../lib/gsap";

/*
 * Client logos (in colour, no tiles) that turn like the faces of a Rubik's cube: every slot is a
 * cube, and one after another (one at a time, a few seconds apart, left to right) they roll down a quarter turn to
 * bring up the next logo of their own share of the list. With reduced motion the tiles stay put.
 */
export default function LogoCubes({
  logos,
  slots,
  label,
}: {
  logos: Client[];
  slots: number;
  label: string;
}) {
  const groups = Array.from({ length: slots }, (_, i) =>
    logos.filter((_, j) => j % slots === i),
  );
  const [idx, setIdx] = useState<number[]>(() => groups.map(() => 0));
  const [turning, setTurning] = useState<number | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let k = 0;
    let id = 0;
    const start = window.setTimeout(() => {
      id = window.setInterval(() => {
        if (document.hidden) return;
        setTurning(k % slots);
        k++;
      }, 3200);
    }, 3000);
    return () => {
      window.clearTimeout(start);
      window.clearInterval(id);
    };
  }, [slots]);

  const done = (i: number) => {
    setIdx((v) => v.map((n, j) => (j === i ? n + 1 : n)));
    setTurning((t) => (t === i ? null : t));
  };

  // the first logo sits on the left edge and the last on the right edge (lined up with the
  // header and the text above), the others centred in their slots
  const face = (i: number) =>
    `absolute inset-0 flex items-center ${i === 0 ? "justify-start" : i === slots - 1 ? "justify-end" : "justify-center"} [backface-visibility:hidden]`;

  return (
    <ul aria-label={label} className="flex justify-between gap-3 sm:gap-4">
      {groups.map((g, i) => {
        const cur = g[idx[i] % g.length];
        const next = g[(idx[i] + 1) % g.length];
        const on = turning === i;
        return (
          <li key={i} className="hx-logo h-[4.5rem] w-[clamp(5.5rem,12vw,10rem)] min-w-0 [perspective:700px]">
            <div
              className="relative h-full [transform-style:preserve-3d]"
              style={{
                // pushed back by half its depth so the front face sits flat at the row (true size, true edges)
                transform: on ? "translateZ(-2.25rem) rotateX(-90deg)" : "translateZ(-2.25rem) rotateX(0deg)",
                transition: on ? "transform 0.85s cubic-bezier(0.65,0,0.25,1)" : "none",
              }}
              onTransitionEnd={(e) => e.target === e.currentTarget && on && done(i)}
            >
              <div className={face(i)} style={{ transform: "translateZ(2.25rem)" }}>
                <img src={cur.logo} alt={cur.name} loading="lazy" className="max-h-9 max-w-full object-contain sm:max-h-10" />
              </div>
              <div aria-hidden="true" className={face(i)} style={{ transform: "rotateX(90deg) translateZ(2.25rem)", visibility: on ? "visible" : "hidden" }}>
                <img src={next.logo} alt="" loading="lazy" className="max-h-9 max-w-full object-contain sm:max-h-10" />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
