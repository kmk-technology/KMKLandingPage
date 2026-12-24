import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { benefits, strengths } from "../../content/site";
import { useLang } from "../../i18n/context";
import { ScrollTrigger } from "../../lib/gsap";
import { scrollToEl } from "../../lib/smooth";
import { btn, h2Cls, Tag } from "./ui";

/*
 * What KMK brings, on a warm grey band. Desktop: the heading and an accordion stay on the left
 * while dark cards go by on the right; the card in view opens its item, and a line under the
 * item fills as you read through the card. Phones: each item sits above its card.
 */

const SHOTS = [
  { src: "/home/journey-workflows.webp", pos: "center" },
  { src: "/home/journey-experience.webp", pos: "center" },
  { src: "/home/journey-return.webp", pos: "center" },
  { src: "/home/journey-reports.webp", pos: "center" },
];
const TO = ["/product/medifam", "/products", "/clients", "/product/digital-info"];

export default function Approach() {
  const { t, lang } = useLang();
  const vi = lang === "vi";
  const [active, setActive] = useState(0);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);

  const short = [
    vi ? "Tự động hóa quy trình" : "Automated workflows",
    vi ? "Trải nghiệm hiện đại" : "A modern experience",
    vi ? "Khách hàng quay lại" : "Customers who return",
    vi ? "Báo cáo cho lãnh đạo" : "Reports for leaders",
  ];

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    if (!mq.matches) return;
    const sts = cards.current.map((el, i) =>
      el
        ? ScrollTrigger.create({
            trigger: el,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (st) => st.isActive && setActive(i),
            onUpdate: (st) => {
              const b = bars.current[i];
              if (b) b.style.transform = `scaleX(${st.progress})`;
            },
          })
        : null,
    );
    return () => sts.forEach((s) => s?.kill());
  }, [lang]);

  const card = (i: number, track = false) => (
    <article
      ref={track ? (el) => (cards.current[i] = el) : undefined}
      className="relative overflow-hidden rounded-[1rem] border border-ink/[0.08] bg-white p-[clamp(1.25rem,2.4vw,1.75rem)] text-ink shadow-[0_30px_60px_-44px_rgba(20,40,90,0.45)] [background-image:radial-gradient(rgba(35,121,229,0.12)_1px,transparent_1px)] [background-size:18px_18px]"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-[clamp(1.6rem,1.2rem+1.2vw,2.25rem)] font-normal leading-tight">
          {short[i]}
        </h3>
        <Link
          to={TO[i]}
          className="mt-1 inline-flex h-7 shrink-0 items-center gap-1.5 rounded-[4px] border border-ink/20 px-2 text-[0.75rem] text-ink transition-colors hover:border-brand hover:text-brand"
        >
          {vi ? "Xem thêm" : "Learn more"} <span aria-hidden="true">↳</span>
        </Link>
      </div>
      <div className="mt-8 overflow-hidden rounded-[0.75rem] border border-ink/[0.06]">
        <img
          src={SHOTS[i].src}
          alt=""
          width={1586}
          height={992}
          loading="lazy"
          className="block aspect-[16/10] w-full object-cover"
          style={{ objectPosition: SHOTS[i].pos }}
        />
      </div>
    </article>
  );

  return (
    <section aria-labelledby="approach-title" className="bg-[#f5f6f8] py-[clamp(4.5rem,12vh,8rem)]">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-[clamp(3rem,6vw,6rem)]">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start">
          <Tag>{vi ? "Giải pháp 360°" : "360° digitalisation"}</Tag>
          <h2 id="approach-title" className={`${h2Cls} mt-4 max-w-[15ch] text-ink`}>
            {vi ? "Không chỉ phần mềm, mà cả hành trình số" : "More than software, the whole journey"}
          </h2>
          <p className="fade mt-5 max-w-[30rem] text-[1rem] leading-relaxed text-ink/70">
            {t(strengths.lead)}
          </p>

          {/* desktop accordion */}
          <ul className="mt-10 hidden border-t border-ink/15 lg:block">
            {benefits.map((b, i) => {
              const on = i === active;
              return (
                <li key={i} className="relative border-b border-ink/15">
                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => {
                      const el = cards.current[i];
                      if (el) scrollToEl(el);
                    }}
                    className={`w-full py-4 text-left font-display text-[1.25rem] transition-colors ${on ? "text-ink" : "text-ink/60 hover:text-ink"}`}
                  >
                    {t(b.title)}
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out-expo ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[30rem] text-[0.875rem] leading-relaxed text-ink/75">
                        {t(b.body)}
                      </p>
                      <Link to={TO[i]} className={`${btn("line")} mb-5 mt-4 min-h-[2.125rem] px-2.5 text-[0.8125rem]`}>
                        {vi ? "Xem thêm" : "Learn more"}
                      </Link>
                    </div>
                  </div>
                  <span
                    ref={(el) => (bars.current[i] = el)}
                    aria-hidden="true"
                    className={`absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-ink transition-opacity ${on ? "opacity-100" : "opacity-0"}`}
                  />
                </li>
              );
            })}
          </ul>
        </div>

        {/* desktop: the cards scroll past */}
        <div className="hidden space-y-6 lg:block">
          {benefits.map((_, i) => (
            <div key={i}>{card(i, true)}</div>
          ))}
        </div>

        {/* phones: item above card */}
        <div className="space-y-12 lg:hidden">
          {benefits.map((b, i) => (
            <div key={i} className="fade">
              <h3 className="border-t border-ink/15 pt-4 font-display text-[1.25rem] text-ink">
                {t(b.title)}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink/75">{t(b.body)}</p>
              <div className="mt-5">{card(i)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
