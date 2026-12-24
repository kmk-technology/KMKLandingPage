import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { useLocation } from "react-router-dom";
import { gsap, prefersReducedMotion, ScrollTrigger } from "../../lib/gsap";
import { appReady } from "../../lib/ready";
import { scrollToY, startSmoothScroll } from "../../lib/smooth";
import BackToTop from "../layout/BackToTop";
import { useInteractive, usePageMeta } from "./motion";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

/**
 * Shell of every page: the header, the page under it, the footer (always down at the bottom,
 * even on a short page) and the back-to-top button. A new page opens at the top and rises in;
 * cards inside respond to the pointer (tilt and spotlight). Smooth scrolling starts once the
 * loader is done.
 */
export default function SiteLayout({
  title,
  description,
  children,
  flush = false,
}: {
  title: string;
  description: string;
  children: ReactNode;
  /** the page's opening runs up under the floating header (home) */
  flush?: boolean;
}) {
  const { pathname } = useLocation();
  const root = useRef<HTMLDivElement>(null);
  usePageMeta(title, description);
  useInteractive(root);

  useEffect(() => {
    appReady.then(() => {
      startSmoothScroll();
      ScrollTrigger.refresh();
    });
  }, []);

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
      scrollToY(0, true);
    }
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("load", refresh);
    };
  }, [pathname]);

  return (
    <div ref={root} className="flex min-h-[100svh] flex-col bg-white">
      <SiteHeader />
      <main
        id="main"
        key={pathname}
        className={`page-enter relative flex-1 bg-white ${flush ? "" : "pt-[var(--header-h)]"}`}
      >
        {children}
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}

/** The light-blue opening panel: runs up under the floating header, lower corners rounded. */
export const heroPanel =
  "relative -mt-[var(--header-h)] overflow-hidden bg-[linear-gradient(180deg,#f4f8ff_0%,#e3eeff_100%)] [--curve:3.5rem] [border-bottom-left-radius:var(--curve)] [border-bottom-right-radius:var(--curve)]";

/** The panel's rounded lower corners straighten out as the page scrolls on. */
export function useStraighten(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const tw = gsap.fromTo(
      el,
      { "--curve": "3.5rem" },
      {
        "--curve": "0rem",
        ease: "none",
        scrollTrigger: { trigger: el, start: "top top", end: "bottom 30%", scrub: true },
      },
    );
    return () => {
      tw.scrollTrigger?.kill();
      tw.kill();
    };
  }, [ref]);
}

/**
 * Page opening, as on the home page: a light-blue panel that runs up under the floating header,
 * its lower corners rounded (they straighten out as the page scrolls on). The title sits on the
 * left in a regular weight, a word or two in blue, with a short line under it; a faint dot grid
 * and a soft glow fill the right.
 */
export function PageHero({
  title,
  sub,
  tag,
  actions,
}: {
  title: ReactNode;
  sub?: ReactNode;
  /** small boxed label above the title */
  tag?: ReactNode;
  /** buttons under the text */
  actions?: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useStraighten(ref);
  return (
    <section
      ref={ref}
      className={`${heroPanel} pb-[clamp(3.5rem,9vh,5.5rem)] pt-[calc(var(--header-h)+clamp(3rem,10vh,6rem))]`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgba(35,121,229,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(35,121,229,0.08)_1px,transparent_1px)] [background-size:44px_44px] [background-position:-1px_-1px]"
      />
      <span
        aria-hidden="true"
        className="blob right-[8%] top-[10%] h-[80%] w-[34%] bg-[#9fc4ff]/40"
      />
      <img
        src="/logo/kmk/logo-mark-hd.png"
        alt=""
        aria-hidden="true"
        className="page-in pointer-events-none absolute right-[14%] top-1/2 hidden w-[clamp(7rem,11vw,10rem)] -translate-y-[38%] drop-shadow-[0_24px_40px_rgba(20,60,140,0.25)] lg:block"
      />
      <div className="shell relative">
        {tag ? (
          <span className="page-in mb-5 inline-flex h-[1.375rem] items-center rounded-[4px] border border-ink/25 px-1.5 text-[0.6875rem] font-semibold uppercase leading-none text-ink">
            {tag}
          </span>
        ) : null}
        <h1 className="page-h max-w-[22ch] font-display text-[clamp(2.3rem,1.5rem+2.8vw,3.75rem)] font-normal leading-[1.1] text-ink lg:max-w-[min(22ch,60%)]">
          {title}
        </h1>
        {sub ? (
          <p className="page-in mt-6 max-w-[40rem] text-[1.0625rem] leading-relaxed text-ink/75">
            {sub}
          </p>
        ) : null}
        {actions ? <div className="page-in mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">{actions}</div> : null}
      </div>
    </section>
  );
}
