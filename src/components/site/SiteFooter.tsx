import { useRef, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { company, products, services } from "../../content/site";
import { useLang } from "../../i18n/context";
import { contactFor, SHOW_CAREERS } from "./pages";
import { gsap, prefersReducedMotion, useGSAP } from "../../lib/gsap";

/*
 * Site footer: the company name, very large, rises with the scroll (its letters in slowly
 * drifting blue gradients) and the light-grey link panel with rounded top corners slides over
 * its foot; in the panel, five columns of links (products, services, company, support, social
 * & language), the official logo with the address, a hairline and the last line with the
 * copyright, legal links and a two-way language switch.
 */
export default function SiteFooter() {
  const { t, lang, setLang } = useLang();
  const vi = lang === "vi";
  const head = "text-[0.875rem] font-semibold text-ink";
  const item = "text-[0.875rem] text-ink/70 transition-colors hover:text-brand";
  const list = "mt-3 space-y-2";
  const ext = vi ? " (mở tab mới)" : " (opens in a new tab)";
  const wordWrap = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLParagraphElement>(null);

  // The name rises out of the bottom edge as the page reaches its end and sinks back when
  // scrolling up again (scrubbed to the scroll position).
  useGSAP(
    () => {
      if (prefersReducedMotion() || !word.current) return;
      gsap.fromTo(
        word.current,
        { yPercent: 70 },
        {
          yPercent: 0,
          ease: "none",
          scrollTrigger: { trigger: wordWrap.current, start: "top bottom", end: "bottom 70%", scrub: 0.6 },
        },
      );
    },
    { scope: wordWrap },
  );

  return (
    <footer className="overflow-hidden bg-white text-ink">
        <div ref={wordWrap} aria-hidden="true" className="select-none overflow-hidden px-[1.5vw]">
          <p
            ref={word}
            className="flex justify-center whitespace-nowrap pt-[clamp(3rem,8vh,5rem)] font-display text-[13vw] font-semibold uppercase leading-[0.95] [font-stretch:75%] [font-variation-settings:'opsz'_144] will-change-transform"
          >
            {"KMK TECHNOLOGY".split("").map((ch, i) =>
              ch === " " ? (
                <span key={i} className="w-[0.2em] shrink-0" />
              ) : (
                <span key={i} className="wordmark-glyph pb-[0.08em]" style={{ "--d": i } as CSSProperties}>
                  {ch}
                </span>
              ),
            )}
          </p>
        </div>
      <div className="relative z-10 -mt-[3.9vw] rounded-t-[1.25rem] bg-[#f5f6f8] sm:rounded-t-[1.75rem]">
        <div className="shell pb-8 pt-14">
          <nav
            aria-label={vi ? "Liên kết chân trang" : "Footer links"}
            className="grid gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5"
          >
            <div>
              <p className={head}>{vi ? "Sản phẩm" : "Products"}</p>
              <ul className={list}>
                <li>
                  <Link to="/products" className={item}>
                    {vi ? "Tổng quan" : "Overview"}
                  </Link>
                </li>
                {products.map((p) => (
                  <li key={p.key}>
                    <Link to={`/product/${p.key}`} className={item}>
                      {p.name === "MEDIFAM" ? "Medifam" : p.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={head}>{vi ? "Dịch vụ" : "Services"}</p>
              <ul className={list}>
                {services.map((s) => (
                  <li key={s.key}>
                    <Link to={contactFor(s.key)} className={item}>
                      {t(s.title)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={head}>{vi ? "Công ty" : "Company"}</p>
              <ul className={list}>
                <li>
                  <Link to="/about" className={item}>
                    {vi ? "Về chúng tôi" : "About us"}
                  </Link>
                </li>
                <li>
                  <Link to="/clients" className={item}>
                    {vi ? "Khách hàng" : "Clients"}
                  </Link>
                </li>
                <li>
                  <Link to="/technology" className={item}>
                    {vi ? "Công nghệ" : "Technology"}
                  </Link>
                </li>
                {SHOW_CAREERS ? (
                  <li>
                    <Link to="/careers" className={item}>
                      {vi ? "Tuyển dụng" : "Careers"}
                    </Link>
                  </li>
                ) : null}
                <li>
                  <Link to="/contact" className={item}>
                    {vi ? "Liên hệ" : "Contact us"}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <p className={head}>{vi ? "Hỗ trợ" : "Support"}</p>
              <ul className={list}>
                <li>
                  <Link to="/contact" className={item}>
                    {vi ? "Gửi yêu cầu tư vấn" : "Request a consultation"}
                  </Link>
                </li>
                <li>
                  <a href={company.phoneHref} className={item}>
                    {company.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${company.email}`} className={`${item} break-all`}>
                    {company.email}
                  </a>
                </li>
                <li>
                  <a href={company.mapHref} target="_blank" rel="noopener noreferrer" className={item}>
                    {vi ? "Chỉ đường văn phòng" : "Office directions"}
                    <span className="sr-only">{ext}</span>
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className={head}>{vi ? "Mạng xã hội" : "Social"}</p>
              <ul className={list}>
                {[
                  { href: company.facebookHref, label: "Facebook" },
                  { href: company.messengerHref, label: "Messenger" },
                ].map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className={item}>
                      {s.label}
                      <span className="sr-only">{ext}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <p className={`${head} mt-8`}>{vi ? "Ngôn ngữ" : "Languages"}</p>
              <ul className={list}>
                <li>
                  <button type="button" onClick={() => setLang("en")} className={item} lang="en">
                    English
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => setLang("vi")} className={item} lang="vi">
                    Tiếng Việt
                  </button>
                </li>
              </ul>
            </div>
          </nav>

          <div className="mt-14">
            <img src="/logo/kmk/long-logo-trim.png" alt="KMK Technology" className="h-10 w-auto" />
          </div>
          <p className="mt-3 text-[0.8125rem] text-ink/60">
            {t(company.legalName)} · {t(company.address)}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-5 text-[0.8125rem] text-ink/65">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>
                © {new Date().getFullYear()} KMK Technology. {vi ? "Bảo lưu mọi quyền." : "All rights reserved."}
              </span>
              <span aria-hidden="true">|</span>
              <Link to="/projects/medcg/terms" className="hover:text-brand">
                {vi ? "Điều khoản dịch vụ" : "Terms of service"}
              </Link>
              <span aria-hidden="true">|</span>
              <Link to="/projects/medcg/policy" className="hover:text-brand">
                {vi ? "Chính sách bảo mật" : "Privacy policy"}
              </Link>
            </p>
            <div className="flex items-center gap-2">
              <div role="group" aria-label={vi ? "Ngôn ngữ" : "Language"} className="flex rounded-[4px] border border-ink/15 p-0.5">
                {(["en", "vi"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    aria-pressed={lang === l}
                    onClick={() => setLang(l)}
                    className={`h-7 rounded-[3px] px-2.5 text-[0.75rem] font-semibold uppercase transition-colors ${lang === l ? "bg-white text-ink shadow-sm" : "text-ink/55 hover:text-brand"}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
              <span className="hidden h-8 items-center rounded-[4px] border border-ink/15 px-2.5 text-[0.6875rem] font-semibold uppercase text-ink/60 sm:inline-flex">
                {company.motto}
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
