import { useEffect, useRef } from "react";
import { corporateClients, medicalClients } from "../../content/site";
import { gsap } from "../../lib/gsap";

/*
 * Every client, in their own colours, running sideways on white: enterprises first, then the
 * healthcare providers. The row runs briskly and eases down to a slow drift under the pointer
 * (it never stops).
 */
export default function LogoMarquee() {
  const logos = [...corporateClients, ...medicalClients];
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = track.current;
    const anim = el?.getAnimations()[0];
    if (!el || !anim) return;
    const rate = { v: 1 };
    const to = (v: number) =>
      gsap.to(rate, { v, duration: 0.8, ease: "power2.out", overwrite: true, onUpdate: () => void (anim.playbackRate = rate.v) });
    const slow = () => to(0.2);
    const fast = () => to(1);
    el.addEventListener("pointerenter", slow);
    el.addEventListener("pointerleave", fast);
    return () => {
      el.removeEventListener("pointerenter", slow);
      el.removeEventListener("pointerleave", fast);
      gsap.killTweensOf(rate);
    };
  }, []);

  return (
    <div className="border-t border-ink/[0.08] pb-[clamp(3.5rem,9vh,5.5rem)] pt-[clamp(2rem,5vh,3rem)]">
      <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]">
        <ul ref={track} className="flex w-max animate-marquee items-center [--marquee-duration:70s]">
          {[...logos, ...logos].map((c, i) => (
            <li
              key={i}
              aria-hidden={i >= logos.length}
              className="grid h-20 w-[10.5rem] shrink-0 place-items-center px-5"
            >
              <img
                src={c.logo}
                alt={i < logos.length ? c.name : ""}
                loading="lazy"
                className="max-h-12 max-w-full object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
