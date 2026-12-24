import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { products, services } from "../../content/site";
import { useLang } from "../../i18n/context";
import Icon from "../ui/Icon";
import LiquidGlass from "../ui/LiquidGlass";
import { contactFor, pages } from "./pages";

/*
 * Site header: a floating liquid-glass bar (refracting, mirror-like rim) inside the page margins with small rounded corners -
 * the official logo (in colour) on the left; the pages, the language and a solid "Contact"
 * button on the right. "Products & Services" opens a panel with the products and services.
 * Phones: a menu button opens the pages as a list under the bar.
 */
export default function SiteHeader() {
  const { t, lang, setLang } = useLang();
  const vi = lang === "vi";
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const closeT = useRef<number>();

  useEffect(() => {
    setOpen(false);
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    if (!open && !menu) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open, menu]);

  const isActive = (to: string) =>
    to === "/"
      ? pathname === "/"
      : pathname === to || (to === "/products" && pathname.startsWith("/product"));
  const other = vi ? "en" : "vi";

  const link = "text-ink hover:text-brand";
  const lineBtn = "border-ink/20 text-ink hover:border-ink/50";
  const solid = "bg-brand text-white hover:bg-brand-deep";
  const nav = pages.filter((p) => p.to !== "/" && p.to !== "/contact");

  const openMenu = () => {
    window.clearTimeout(closeT.current);
    setMenu(true);
  };
  const closeMenu = () => {
    closeT.current = window.setTimeout(() => setMenu(false), 120);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-2.5">
      <div className="shell">
        <div className="lg-shadow pointer-events-auto relative rounded-[8px] sm:-mx-3">
        <LiquidGlass
          radius={8}
          className={`rounded-[8px] text-ink ![clip-path:inset(0_round_8px)] ${menu || open ? "!bg-white/[0.92]" : ""}`}
        >
          <div className="flex h-14 items-center justify-between gap-6 px-3">
            <Link to="/" aria-label="KMK Technology" className="shrink-0">
              <img
                src="/logo/kmk/long-logo-trim.png"
                alt="KMK Technology"
                className="h-8 w-auto"
              />
            </Link>

            <div className="flex items-center gap-1.5">
              <nav aria-label={vi ? "Trang" : "Pages"} className="mr-3 hidden lg:block">
                <ul className="flex items-center">
                  {nav.map((p) => {
                    const on = isActive(p.to);
                    const drop = p.to === "/products";
                    return (
                      <li
                        key={p.to}
                        onMouseEnter={drop ? openMenu : undefined}
                        onMouseLeave={drop ? closeMenu : undefined}
                      >
                        <span className="flex items-center">
                          <NavLink
                            to={p.to}
                            aria-current={on ? "page" : undefined}
                            className={`relative block rounded-[4px] px-3 py-2 text-[0.875rem] font-medium transition-colors ${link}`}
                          >
                            {t(p.label)}
                            <span
                              aria-hidden="true"
                              className={`absolute inset-x-3 bottom-1 h-px origin-left bg-current transition-transform duration-300 ${on ? "scale-x-100" : "scale-x-0"}`}
                            />
                          </NavLink>
                          {drop ? (
                            <button
                              type="button"
                              aria-expanded={menu}
                              aria-controls="products-menu"
                              aria-label={vi ? "Mở danh sách sản phẩm" : "Open products list"}
                              onClick={() => setMenu((v) => !v)}
                              className={`-ml-2 grid h-8 w-6 place-items-center ${link}`}
                            >
                              <svg viewBox="0 0 24 24" className={`h-3.5 w-3.5 transition-transform ${menu ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                                <path d="m6 9 6 6 6-6" />
                              </svg>
                            </button>
                          ) : null}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <button
                type="button"
                onClick={() => setLang(other)}
                aria-label={vi ? "Switch to English" : "Chuyển sang tiếng Việt"}
                className={`inline-flex h-9 items-center gap-1.5 rounded-[4px] border px-2.5 text-[0.8125rem] font-medium transition-colors ${lineBtn}`}
              >
                <Icon name="globe" className="text-[0.95rem]" />
                <span className="uppercase">{lang}</span>
              </button>
              <Link
                to="/contact"
                className={`hidden h-9 items-center rounded-[4px] px-3 text-[0.8125rem] font-medium transition-colors xs:inline-flex ${solid}`}
              >
                {vi ? "Liên hệ" : "Contact"}
              </Link>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="site-menu"
                aria-label={open ? (vi ? "Đóng menu" : "Close menu") : "Menu"}
                className={`grid h-9 w-9 place-items-center rounded-[4px] lg:hidden ${link}`}
              >
                {open ? (
                  <Icon name="close" className="text-[1.15rem]" />
                ) : (
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
                    <path d="M4 7h16M4 12h16M4 17h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {/* desktop: products & services panel */}
          {menu ? (
          <div
            id="products-menu"
            onMouseEnter={openMenu}
            onMouseLeave={closeMenu}
            className="hidden border-t border-ink/[0.08] lg:block"
          >
            <div className="grid grid-cols-[1fr_1fr_1.1fr] gap-8 p-6">
              <div>
                <p className="text-[0.6875rem] font-semibold uppercase text-ink/50">{vi ? "Sản phẩm" : "Products"}</p>
                <ul className="mt-3 space-y-1">
                  {products.map((p) => (
                    <li key={p.key}>
                      <Link to={`/product/${p.key}`} className="block rounded-[6px] p-2.5 transition-colors hover:bg-[#f5f6f8]">
                        <span className="block text-[0.9375rem] font-medium text-ink">{p.name === "MEDIFAM" ? "Medifam" : p.name}</span>
                        <span className="mt-0.5 block text-[0.8125rem] text-ink/60">{t(p.category)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[0.6875rem] font-semibold uppercase text-ink/50">{vi ? "Dịch vụ" : "Services"}</p>
                <ul className="mt-3 space-y-1">
                  {services.map((s) => (
                    <li key={s.key}>
                      <Link to={contactFor(s.key)} className="block rounded-[6px] p-2.5 transition-colors hover:bg-[#f5f6f8]">
                        <span className="block text-[0.9375rem] font-medium text-ink">{t(s.title)}</span>
                        <span className="mt-0.5 block text-[0.8125rem] text-ink/60">{t(s.short)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/products"
                className="group relative flex flex-col justify-end overflow-hidden rounded-[6px] bg-brand-tint p-5 text-ink"
              >
                <img src="/home/menu-overview.webp" alt="" width={1536} height={1024} className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-white/0" />
                <span className="relative text-[0.6875rem] font-semibold uppercase text-ink/60">{vi ? "Tổng quan" : "Overview"}</span>
                <span className="relative mt-1 flex items-center gap-1.5 font-display text-[1.25rem]">
                  {vi ? "Tất cả sản phẩm & dịch vụ" : "All products & services"}
                  <Icon name="arrowRight" className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </div>
          </div>
          ) : null}

          {/* phones: the pages as a list */}
          <nav
            id="site-menu"
            aria-label={vi ? "Trang" : "Pages"}
            hidden={!open}
            className="border-t border-ink/[0.08] lg:hidden"
          >
            <ul className="px-4 py-2">
              {pages.map((p) => {
                const on = isActive(p.to);
                return (
                  <li key={p.to}>
                    <NavLink
                      to={p.to}
                      aria-current={on ? "page" : undefined}
                      className={`flex min-h-[50px] items-center justify-between border-b border-ink/[0.06] text-[1rem] ${on ? "text-brand" : "text-ink"}`}
                    >
                      {t(p.label)}
                      <Icon name="arrowRight" className="text-ink/30" />
                    </NavLink>
                  </li>
                );
              })}
            </ul>
            <div className="px-4 pb-4 pt-2">
              <Link to="/contact" className="flex h-11 items-center justify-center rounded-[4px] bg-brand text-[0.9375rem] font-medium text-white">
                {vi ? "Liên hệ tư vấn" : "Talk to KMK"}
              </Link>
            </div>
          </nav>
        </LiquidGlass>
        </div>
      </div>
    </header>
  );
}
