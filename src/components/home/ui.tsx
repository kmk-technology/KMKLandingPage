import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Icon from "../ui/Icon";

/*
 * Small building blocks the home page shares: the boxed uppercase tag over a heading, the two
 * button styles (solid blue, hairline outline), and the uppercase text link with an arrow.
 * `tone` is the surface they sit on.
 */
export type Tone = "light" | "dark" | "blue";

export function Tag({ children, tone = "light" }: { children: ReactNode; tone?: Tone }) {
  const c =
    tone === "light"
      ? "border-ink/25 text-ink"
      : "border-white/35 text-white";
  return (
    <span
      className={`fade inline-flex h-[1.375rem] items-center rounded-[4px] border px-1.5 text-[0.6875rem] font-semibold uppercase leading-none ${c}`}
    >
      {children}
    </span>
  );
}

const btnBase =
  "inline-flex min-h-[2.5rem] items-center justify-center gap-2 rounded-[4px] px-3.5 text-[0.875rem] font-medium transition-colors duration-200";

export function btn(kind: "solid" | "line", tone: Tone = "light") {
  if (kind === "solid")
    return `${btnBase} ${tone === "blue" ? "bg-white text-brand hover:bg-white/90" : "bg-brand text-white hover:bg-brand-deep"}`;
  return `${btnBase} border ${
    tone === "light"
      ? "border-ink/25 bg-white/60 text-ink hover:border-ink/60 hover:bg-white"
      : "border-white/35 text-white hover:border-white hover:bg-white/10"
  }`;
}

/** Uppercase text link with a small arrow that nudges on hover. */
export function ArrowLink({
  to,
  children,
  tone = "light",
  accent = false,
}: {
  to: string;
  children: ReactNode;
  tone?: Tone;
  accent?: boolean;
}) {
  const c = accent
    ? "text-brand"
    : tone === "light"
      ? "text-ink"
      : "text-white";
  return (
    <Link
      to={to}
      className={`group inline-flex items-center gap-1.5 text-[0.75rem] font-semibold uppercase ${c}`}
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-px transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
        {children}
      </span>
      <Icon
        name="arrowRight"
        className={`text-[0.8rem] transition-transform duration-300 group-hover:translate-x-0.5 ${accent ? "" : "text-brand"}`}
      />
    </Link>
  );
}

/** Heading sizes used across the home page (regular weight, no tracking). */
export const h2Cls =
  "fade font-display text-[clamp(2rem,1.35rem+2.2vw,3.25rem)] font-normal leading-[1.1]";
