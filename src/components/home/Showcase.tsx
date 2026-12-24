import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { products, services } from "../../content/site";
import { useLang } from "../../i18n/context";
import Icon from "../ui/Icon";
import { contactFor } from "../site/pages";
import { ArrowLink, btn, h2Cls, Tag } from "./ui";

/*
 * See what we build: a carousel of large cards (picture with a small dark label, title, an
 * outlined button, KMK as the byline). A row of dots shows where you are; the arrow buttons and
 * a sideways swipe move it. Two cards show at a time on desktop, with the next one peeking in.
 */
const PHOTO: Record<string, string> = {
  medifam: "/home/show-medifam.webp",
  "digital-info": "/home/show-digital-info.webp",
  software: "/home/show-software.webp",
  erp: "/home/show-erp.webp",
  digital: "/home/show-consulting.webp",
  outsourcing: "/home/show-outsourcing.webp",
};

export default function Showcase() {
  const { t, lang } = useLang();
  const vi = lang === "vi";
  const track = useRef<HTMLUListElement>(null);
  const [idx, setIdx] = useState(0);

  const items = [
    ...products.map((p) => ({
      key: p.key,
      label: vi ? "Sản phẩm" : "Product",
      title: p.name === "MEDIFAM" ? "Medifam" : p.name,
      sub: t(p.category),
      to: `/product/${p.key}`,
    })),
    ...services.map((s) => ({
      key: s.key,
      label: vi ? "Dịch vụ" : "Service",
      title: t(s.title),
      sub: t(s.short),
      to: contactFor(s.key),
    })),
  ];

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const on = () => {
      const card = el.firstElementChild as HTMLElement | null;
      if (!card) return;
      const step = card.offsetWidth + 24;
      setIdx(Math.round(el.scrollLeft / step));
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, []);

  const go = (d: number) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: d * (card.offsetWidth + 24), behavior: "smooth" });
  };
  const max = items.length - 1;

  return (
    <section aria-labelledby="show-title" className="overflow-hidden bg-[#f5f6f8] py-[clamp(4.5rem,12vh,8rem)]">
      <div className="shell">
        <Tag>{vi ? "Sản phẩm & dịch vụ" : "Products & services"}</Tag>
        <h2 id="show-title" className={`${h2Cls} mt-4 text-ink`}>
          {vi ? "Những gì chúng tôi xây dựng" : "See what we build"}
        </h2>
        <p className="fade mt-2 font-display text-[clamp(1.2rem,1rem+0.6vw,1.5rem)] text-ink/75">
          {vi ? "Sản phẩm và dịch vụ của KMK Technology." : "Products and services from KMK Technology."}
        </p>
        <div className="fade mt-6">
          <ArrowLink to="/products">{vi ? "Tất cả sản phẩm" : "All products"}</ArrowLink>
        </div>

        <div className="fade mt-8 flex items-center gap-3">
          <div className="flex h-10 items-center gap-1.5 rounded-[4px] border border-ink/15 bg-white px-3">
            {items.map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full transition-all duration-300 ${i === idx ? "w-6 bg-ink" : "w-1 bg-ink/25"}`}
              />
            ))}
          </div>
          <div className="flex overflow-hidden rounded-[4px] border border-ink/15 bg-white">
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={idx <= 0}
              aria-label={vi ? "Trước" : "Previous"}
              className="grid h-10 w-10 place-items-center text-ink transition-colors hover:bg-ink/[0.04] disabled:text-ink/25"
            >
              <Icon name="arrowRight" className="rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={idx >= max}
              aria-label={vi ? "Tiếp" : "Next"}
              className="grid h-10 w-10 place-items-center border-l border-ink/15 text-ink transition-colors hover:bg-ink/[0.04] disabled:text-ink/25"
            >
              <Icon name="arrowRight" />
            </button>
          </div>
        </div>

        <ul
          ref={track}
          className="-mx-[var(--gutter)] mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((it) => (
            <li
              key={it.key}
              className="group w-[86%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/1.6)] lg:w-[calc((100%-1.5rem)/2.08)]"
            >
              <Link to={it.to} className="block">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[6px] bg-[#f5f6f8]">
                  <img
                    src={PHOTO[it.key]}
                    width={1672}
                    height={941}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-3 top-3 rounded-[3px] bg-ink px-1.5 py-1 text-[0.6875rem] font-semibold uppercase leading-none text-white">
                    {it.label}
                  </span>
                </div>
              </Link>
              <div className="mt-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-[1.375rem] font-normal leading-snug text-ink">
                    <Link to={it.to} className="hover:text-brand">
                      {it.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-[0.9375rem] text-ink/65">{it.sub}</p>
                </div>
                <Link to={it.to} className={`${btn("line")} min-h-[2.125rem] shrink-0 px-2.5 text-[0.8125rem]`} tabIndex={-1}>
                  {vi ? "Xem thêm" : "Learn more"}
                </Link>
              </div>
              <p className="mt-6 flex items-center gap-2.5 text-[0.8125rem] text-ink/70">
                <span className="grid h-7 w-7 place-items-center rounded-full border border-ink/10 bg-white">
                  <img src="/logo/kmk/logo-mark-hd.png" alt="" className="h-4 w-auto" />
                </span>
                <span>
                  <b className="font-semibold text-ink">KMK Technology</b>
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
