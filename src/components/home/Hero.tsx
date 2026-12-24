import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { clearLogos, homeCopy } from "../../content/site";
import { useLang } from "../../i18n/context";
import {
  gsap,
  MOTION_OK,
  POINTER_FINE,
  prefersReducedMotion,
  ScrollTrigger,
  useGSAP,
} from "../../lib/gsap";
import { appReady, setMarkStage } from "../../lib/ready";
import type { MarkScene, Pose } from "../world/markScene";
import LogoCubes from "./LogoCubes";
import { ArrowLink, btn } from "./ui";

/*
 * Opening, on a light-blue panel with rounded lower corners: the slogan (second line in brand
 * blue), a short line, a solid button and an uppercase link on the left; on the right the
 * official 3D mark (the loader's logo lands on it) in a soft glow over a dot grid, with the
 * products and platforms KMK works with floating around it as small white tags. Client logos,
 * in their own colours, along the bottom.
 */

const POSES: Pose[] = [
  { x: 0, y: 0.02, scale: 0.6, ry: -0.42, rx: 0.1 },
  { x: 0, y: 0.12, scale: 0.52, ry: 0.55, rx: 0.28 },
];

const CHIPS = [
  { label: "Medifam", icon: "/logo/kmk/logo-mark-hd.png", at: "left-[9%] top-[25%]", d: "0s" },
  { label: "Oracle EBS", icon: "/svg/platform/oracle-logo.svg", at: "right-[9%] top-[25%]", d: "-2s" },
  { label: "SAP", icon: "/svg/platform/SAP.svg", at: "left-0 top-[47%]", d: "-4s" },
  { label: "Power Apps", icon: "/svg/platform/PowerApps_scalable.svg", at: "right-0 top-[47%]", d: "-1s" },
  { label: "Power BI", icon: "/svg/platform/PowerBI_scalable.svg", at: "left-[9%] top-[69%]", d: "-3s" },
  { label: "Power Automate", icon: "/svg/platform/PowerAutomate_scalable.svg", at: "right-[5%] top-[69%]", d: "-5s" },
];

// only logos on a transparent ground; enterprise clients first, so the opening row shows them
const LOGOS = clearLogos;

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function Hero() {
  const { t, lang } = useLang();
  const vi = lang === "vi";
  const root = useRef<HTMLElement>(null);
  const markRef = useRef<HTMLCanvasElement>(null);
  const glyphRef = useRef<HTMLCanvasElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  /** 0 = the stream, 1 = scattered over the whole hero (driven by the scroll) */
  const spread = useRef(0);
  const scene = useRef<MarkScene | null>(null);
  const [fallback, setFallback] = useState(false);

  // ---- the 3D mark (built under the preloader, which hands its logo over to it)
  useEffect(() => {
    const canvas = markRef.current;
    if (!canvas) return;
    if (!hasWebGL()) {
      setFallback(true);
      setMarkStage(null);
      return;
    }
    let disposed = false;
    let io: IntersectionObserver | undefined;
    import("../world/markScene")
      .then(({ createMarkScene }) => createMarkScene(canvas, prefersReducedMotion()))
      .then((s) => {
        if (disposed) return s.dispose();
        scene.current = s;
        s.setPoses(POSES);
        let started = false;
        const start = () => {
          if (started || disposed) return;
          started = true;
          io = new IntersectionObserver(([e]) => s.setRunning(e.isIntersecting));
          io.observe(canvas);
          s.setRunning(true);
        };
        setMarkStage({
          rect: () => s.frontRect(),
          startAt: (r) => s.startAt(r),
          morph: (p) => s.setMorph(p),
          show: () => {
            s.show();
            start();
          },
        });
        appReady.then(() => {
          start();
          s.play();
          ScrollTrigger.refresh();
        });
      })
      .catch(() => {
        setFallback(true);
        setMarkStage(null);
      });
    return () => {
      disposed = true;
      io?.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  // ---- the stream of code characters: they drift down a soft S-shaped band behind the mark and,
  //      as the page scrolls on, scatter across the whole hero (and gather again scrolling back)
  useEffect(() => {
    const c = glyphRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const still = prefersReducedMotion();
    const chars = "kmk01{}</>=;:+*#$[]()";
    let w = 0;
    let h = 0;
    /** the visual box (where the stream runs), relative to the canvas */
    let bx = 0;
    let by = 0;
    let bw = 0;
    let bh = 0;
    let raf = 0;
    let running = true;
    let last = 0;
    let s = 0;
    type P = { t: number; o: number; v: number; ch: string; a: number; f: number; sx: number; sy: number; k: number };
    let ps: P[] = [];
    const seed = () => {
      const n = Math.round(Math.min(900, (bw * bh) / 420));
      ps = Array.from({ length: n }, () => ({
        t: Math.random(),
        o: ((Math.random() + Math.random() + Math.random()) / 3 - 0.5) * 2,
        v: 0.012 + Math.random() * 0.03,
        ch: chars[(Math.random() * chars.length) | 0],
        a: Math.random(),
        f: Math.random() < 0.07 ? 1 : 0,
        sx: Math.random(),
        sy: Math.random(),
        k: Math.random(),
      }));
    };
    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = Math.round(w * dpr);
      c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cr = c.getBoundingClientRect();
      const vr = visualRef.current?.getBoundingClientRect();
      bx = vr ? vr.left - cr.left : 0;
      by = vr ? vr.top - cr.top : 0;
      bw = vr ? vr.width : w;
      bh = vr ? vr.height : h;
      seed();
    };
    const font = (px: number) => `500 ${px}px "Google Sans Flex", system-ui, sans-serif`;
    const paint = (dt: number, time: number) => {
      // ease towards the scroll's target so the spread never jumps
      s += (spread.current - s) * Math.min(1, dt * 5 || 1);
      const e = s * s * (3 - 2 * s);
      ctx.clearRect(0, 0, w, h);
      ctx.font = font(11);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (const p of ps) {
        p.t += p.v * dt * (1 - 0.6 * e);
        if (p.t > 1) {
          p.t -= 1;
          p.ch = chars[(Math.random() * chars.length) | 0];
        }
        // most characters fade away as they scatter; about a third stay, sparse, over the hero
        const keep = p.k < 0.32 ? 1 : 1 - e;
        if (keep <= 0.01) continue;
        // the stream: an S through the middle of the visual, crossing behind the mark halfway down
        const band = bw * (0.07 + 0.1 * Math.sin(p.t * Math.PI));
        const cx = bw * (0.5 + 0.16 * Math.sin((p.t - 0.5) * Math.PI * 1.8) + 0.015 * Math.sin(time * 0.4));
        const x0 = bx + cx + p.o * band;
        const y0 = by + p.t * (bh + 40) - 20;
        // scattered: anywhere over the hero, drifting slowly down
        const x1 = p.sx * w + 6 * Math.sin(time * 0.5 + p.a * 6.28);
        const y1 = ((p.sy + time * p.v * 0.12) % 1) * h;
        const edge = 1 - Math.min(1, Math.abs(p.o) * 1.4);
        const twinkle = 0.55 + 0.45 * Math.sin(time * 2 + p.a * 6.28);
        const a0 = p.f ? 0.9 : 0.14 + 0.46 * edge;
        const a1 = p.f ? 0.85 : 0.2 + 0.35 * p.a;
        const alpha = (a0 + (a1 - a0) * e) * twinkle * keep;
        ctx.fillStyle = p.f ? `rgba(27,104,204,${alpha})` : `rgba(35,121,229,${alpha})`;
        // a few characters grow as they scatter, as on a page of loose type
        if (p.f && e > 0.01) ctx.font = font(11 + 9 * e);
        ctx.fillText(p.ch, x0 + (x1 - x0) * e, y0 + (y1 - y0) * e);
        if (p.f && e > 0.01) ctx.font = font(11);
      }
    };
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!running || now - last < 33) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      paint(dt, now / 1000);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);
    if (visualRef.current) ro.observe(visualRef.current);
    const io = new IntersectionObserver(([e]) => (running = e.isIntersecting));
    io.observe(c);
    if (still) paint(0, 0);
    else raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // the curved lower edge straightens out as the page scrolls on
        gsap.fromTo(
          root.current,
          { "--curve": "3.5rem" },
          {
            "--curve": "0rem",
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom 35%",
              scrub: true,
            },
          },
        );
        const intro = gsap.timeline({ paused: true, defaults: { ease: "expo.out" } });
        intro
          .from(".hx-word", { yPercent: 115, duration: 1.3, stagger: 0.06 }, 0)
          .from(".hx-in", { y: 22, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.3)
          .from(".hx-chip", { opacity: 0, scale: 0.9, duration: 1, stagger: 0.08 }, 0.6)
          .from(".hx-logo", { opacity: 0, y: 14, duration: 1, stagger: 0.06 }, 0.7);
        appReady.then(() => intro.play());

        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (st) => scene.current?.setProgress(st.progress),
        });
        // the code stream scatters over the hero as it scrolls away
        ScrollTrigger.create({
          trigger: root.current,
          start: "top top",
          end: "60% top",
          onUpdate: (st) => (spread.current = st.progress),
        });
      });
      mm.add(`${MOTION_OK} and ${POINTER_FINE}`, () => {
        const move = (e: PointerEvent) =>
          scene.current?.setPointer(
            e.clientX / window.innerWidth - 0.5,
            e.clientY / window.innerHeight - 0.5,
          );
        window.addEventListener("pointermove", move, { passive: true });
        return () => window.removeEventListener("pointermove", move);
      });
    },
    { scope: root, dependencies: [lang], revertOnUpdate: true },
  );

  const words = (text: string, cls = "") =>
    text.split(" ").map((w, i, arr) => (
      <span key={`${text}-${i}`}>
        <span className="rt-mask">
          <span className={`rt-word hx-word ${cls}`}>{w}</span>
        </span>
        {i < arr.length - 1 ? " " : null}
      </span>
    ));

  return (
    <section
      ref={root}
      id="kmk"
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-[linear-gradient(180deg,#f4f8ff_0%,#e3eeff_100%)] text-ink [--curve:3.5rem] [border-bottom-left-radius:var(--curve)] [border-bottom-right-radius:var(--curve)]"
    >
      <canvas ref={glyphRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] h-full w-full" />
      {/* the visual: right half on desktop, a band under the text on phones */}
      <div
        ref={visualRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[22rem] h-[22rem] xs:top-[21rem] sm:top-[20rem] lg:inset-y-0 lg:left-auto lg:right-[max(var(--gutter),calc((100%-1360px)/2+var(--gutter)))] lg:top-0 lg:h-auto lg:w-[46%]"
      >
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(35,121,229,0.18)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />
        <span className="blob left-[22%] top-[18%] h-[60%] w-[56%] bg-[#9fc4ff]/45" />
        <canvas ref={markRef} className="absolute inset-0 z-[2] h-full w-full" />
        {fallback ? (
          <img
            src="/logo/kmk/logo-mark-hd.png"
            alt=""
            className="absolute left-1/2 top-1/2 z-[2] w-[min(18vw,13rem)] min-w-28 -translate-x-1/2 -translate-y-1/2"
          />
        ) : null}
        {/* the outermost chips line up with the header bar edges (it overhangs the content by 0.75rem) */}
        <div className="absolute inset-y-[6%] -left-3 -right-3 z-[3] hidden lg:block">
          {CHIPS.map((c) => (
            <span key={c.label} className={`hx-chip absolute ${c.at}`}>
              <span
                className="flex animate-floaty items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[0.8125rem] font-medium text-ink shadow-[0_12px_30px_-14px_rgba(20,60,140,0.45)]"
                style={{ animationDelay: c.d, animationDuration: "7s" }}
              >
                <img src={c.icon} alt="" className="h-4 w-4 object-contain" />
                {c.label}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="shell relative flex flex-col pt-[calc(var(--header-h)+clamp(2rem,7vh,4rem))] lg:min-h-[min(44rem,86svh)]">
        <div className="relative z-10 max-w-[40rem] flex-1">
          <h1
            id="hero-title"
            className="font-display text-[clamp(2.6rem,1.6rem+3.6vw,4.5rem)] font-normal leading-[1.06]"
          >
            <span className="block font-bold">{words(vi ? "Đơn giản hóa" : "Simplify")}</span>
            <span className="block text-brand">
              {words(vi ? "doanh nghiệp của bạn" : "your business")}
            </span>
          </h1>
          <p className="hx-in mt-7 max-w-[30rem] text-[1.125rem] leading-[1.6] text-ink/75 sm:text-[1.1875rem]">
            {t(homeCopy.positioning)}.{" "}
            {vi
              ? "Phần mềm thế hệ mới, tự động hóa quy trình, giảm sai sót."
              : "Next-generation software that automates processes and reduces errors."}
          </p>
          <div className="hx-in mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to="/contact" className={btn("solid")}>
              {vi ? "Liên hệ tư vấn" : "Talk to KMK"}
            </Link>
            <ArrowLink to="/products">{vi ? "Xem sản phẩm" : "See products"}</ArrowLink>
          </div>
        </div>

        {/* client logos, in their own colours */}
        <div className="relative z-10 mt-[20rem] pb-14 lg:mt-10 lg:pb-16">
          <div className="hidden sm:block">
            <LogoCubes logos={LOGOS} slots={5} label={vi ? "Khách hàng tiêu biểu" : "Selected clients"} />
          </div>
          <div className="sm:hidden">
            <LogoCubes logos={LOGOS} slots={3} label={vi ? "Khách hàng tiêu biểu" : "Selected clients"} />
          </div>
        </div>
      </div>
    </section>
  );
}
