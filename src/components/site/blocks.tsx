import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import Icon from "../ui/Icon";

/*
 * The building blocks the inner pages share, so they read like the home page: the left-aligned
 * section title, the hairline picture card, the light-blue block, the full-width grey band and
 * the closing call to action.
 */

/** Vertical rhythm between sections. */
export const sectionY = "py-[clamp(4.5rem,11vh,7rem)]";

/** Section title in a regular weight, left-aligned; put the words to stress in a .text-brand span. */
export function SectionTitle({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  return (
    <h2
      id={id}
      className="reveal-h max-w-[24ch] font-display text-[clamp(2rem,1.35rem+2.2vw,3.25rem)] font-normal leading-[1.12] text-ink"
    >
      {children}
    </h2>
  );
}

/** A short line under a section title. */
export function SectionLead({ children }: { children: ReactNode }) {
  return (
    <p className="fade mt-5 max-w-[42rem] text-[1.0625rem] leading-[1.7] text-ink/70">
      {children}
    </p>
  );
}

/** Light-grey band across the full width. */
export const greyBand = `bg-[#f5f6f8] ${sectionY}`;

/** The light-blue block with a faint dot grid in its corner. */
export function BlueBlock({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[1rem] bg-[linear-gradient(180deg,#f4f8ff_0%,#e6f0ff_100%)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 [background-image:radial-gradient(rgba(35,121,229,0.18)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_80%_20%,black_10%,transparent_65%)]"
      />
      <div className="relative">{children}</div>
    </div>
  );
}

/**
 * A white card with a hairline border: the picture in a frame, then the title (kept to the same
 * height across a row so the text below lines up) and the rest.
 */
export function PictureCard({
  picture,
  ratio = "aspect-[4/3]",
  title,
  titleId,
  children,
  evenTitle = true,
  as: Tag = "li",
}: {
  picture: ReactNode;
  ratio?: string;
  title: ReactNode;
  titleId?: string;
  children?: ReactNode;
  /** Reserve two lines for the title so the text below lines up across a row. */
  evenTitle?: boolean;
  as?: "li" | "article";
}) {
  return (
    <Tag
      aria-labelledby={Tag === "article" ? titleId : undefined}
      className="group flex h-full flex-col overflow-hidden rounded-[0.75rem] border border-ink/[0.1] bg-white transition-[box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-[0_24px_50px_-32px_rgba(20,40,90,0.45)]"
    >
      <div className={`${ratio} overflow-hidden border-b border-ink/[0.08] bg-[#f4f7fc]`}>
        <div className="h-full w-full transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]">
          {picture}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-[clamp(1.25rem,2vw,1.5rem)]">
        <h3
          id={titleId}
          className={`font-display text-[1.3125rem] font-normal leading-[1.3] text-ink ${evenTitle ? "lg:min-h-[2.6em]" : ""}`}
        >
          {title}
        </h3>
        {children}
      </div>
    </Tag>
  );
}

/** Body text inside a PictureCard. */
export function CardText({ children }: { children: ReactNode }) {
  return (
    <p className="mt-2.5 text-[0.9375rem] leading-[1.7] text-ink/65">
      {children}
    </p>
  );
}

/** The call to action that closes each page: the line large on the left, text and buttons on the right. */
export function CtaBand({
  title,
  text,
  primary,
  secondary,
}: {
  title: ReactNode;
  text: ReactNode;
  primary: { to: string; label: ReactNode };
  secondary?: { to: string; label: ReactNode };
}) {
  return (
    <section aria-labelledby="cta-title" className="pb-[clamp(4.5rem,11vh,7rem)]">
      <div className="shell">
        <div className="fade grid items-center gap-8 border-t border-ink/10 pt-[clamp(3rem,8vh,4.5rem)] lg:grid-cols-2">
          <h2
            id="cta-title"
            className="font-display text-[clamp(2rem,1.3rem+2.4vw,3.4rem)] font-normal leading-[1.1] text-ink"
          >
            {title}
          </h2>
          <div>
            <p className="max-w-[32rem] text-[1rem] leading-[1.7] text-ink/70">{text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to={primary.to}
                className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-[4px] bg-brand px-4 text-[0.9375rem] font-medium text-white transition-colors hover:bg-brand-deep"
              >
                {primary.label}
                <Icon name="arrowRight" />
              </Link>
              {secondary ? (
                <Link
                  to={secondary.to}
                  className="inline-flex min-h-[2.75rem] items-center rounded-[4px] border border-ink/25 px-4 text-[0.9375rem] font-medium text-ink transition-colors hover:border-ink/60"
                >
                  {secondary.label}
                </Link>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Hairline grid: each cell draws its own right and bottom rule, so open rows stay clean. */
export const cells =
  "border-l border-t border-ink/[0.12] [&>*]:border-b [&>*]:border-r [&>*]:border-ink/[0.12]";

/** Section heading on the left: a boxed label, the title and an optional lead. */
export function SectionHead({
  id,
  tag,
  title,
  lead,
  center = false,
  children,
}: {
  id: string;
  tag?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  /** buttons under the lead */
  children?: ReactNode;
}) {
  return (
    <div className={center ? "text-center" : ""}>
      {tag ? (
        <span className="fade mb-4 inline-flex h-[1.375rem] items-center rounded-[4px] border border-ink/25 px-1.5 text-[0.6875rem] font-semibold uppercase leading-none text-ink">
          {tag}
        </span>
      ) : null}
      <h2
        id={id}
        className={`reveal-h max-w-[24ch] font-display text-[clamp(2rem,1.35rem+2.2vw,3.25rem)] font-normal leading-[1.12] text-ink ${center ? "mx-auto" : ""}`}
      >
        {title}
      </h2>
      {lead ? (
        <p
          className={`fade mt-5 max-w-[38rem] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.6] text-ink/65 ${center ? "mx-auto" : ""}`}
        >
          {lead}
        </p>
      ) : null}
      {children ? (
        <div className={`fade mt-8 flex flex-wrap items-center gap-3 ${center ? "justify-center" : ""}`}>{children}</div>
      ) : null}
    </div>
  );
}

/** One large centred sentence between hairlines. */
export function Statement({ children }: { children: ReactNode }) {
  return (
    <section className="border-b border-ink/[0.08] py-[clamp(4rem,10vh,6.5rem)]">
      <p className="shell fade mx-auto max-w-[62rem] text-center font-display text-[clamp(1.6rem,1.15rem+1.6vw,2.6rem)] font-normal leading-[1.25] text-ink">
        {children}
      </p>
    </section>
  );
}

/** A row of very large figures, each with an uppercase caption and a short line. */
export function BigStats({
  items,
}: {
  items: { value: number; suffix?: string; label: ReactNode; text: ReactNode }[];
}) {
  return (
    <dl className="fade-group mt-[clamp(3rem,8vh,5rem)] grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
      {items.map((s, i) => (
        <div key={i} className="flex flex-col items-center text-center">
          <dt className="order-2 mt-5 text-[0.75rem] font-semibold uppercase text-ink/60">{s.label}</dt>
          <dd className="order-1 font-display text-[clamp(3.5rem,2.2rem+4.4vw,6.5rem)] font-normal leading-[0.95] text-ink">
            <span data-count={s.value} data-pad="1">{s.value}</span>
            <span className="text-brand">{s.suffix}</span>
          </dd>
          <dd className="order-3 mt-2 max-w-[16rem] text-[0.875rem] leading-snug text-ink/70">{s.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The closing call to action, centred: a large line, a short sub line and the buttons. */
export function CenterCta({
  title,
  text,
  primary,
  secondary,
}: {
  title: ReactNode;
  text: ReactNode;
  primary: { to: string; label: ReactNode };
  secondary?: { to: string; label: ReactNode };
}) {
  return (
    <section aria-labelledby="cta-title" className="border-t border-ink/[0.08] py-[clamp(5rem,13vh,8rem)]">
      <div className="shell text-center">
        <h2
          id="cta-title"
          className="reveal-h mx-auto max-w-[22ch] font-display text-[clamp(2.25rem,1.4rem+3vw,4rem)] font-normal leading-[1.08] text-ink"
        >
          {title}
        </h2>
        <p className="fade mx-auto mt-5 max-w-[36rem] text-[clamp(1.0625rem,1rem+0.4vw,1.375rem)] leading-[1.5] text-ink/65">
          {text}
        </p>
        <div className="fade mt-9 flex flex-wrap justify-center gap-3">
          <Link
            to={primary.to}
            className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-[4px] bg-brand px-4 text-[0.9375rem] font-medium text-white transition-colors hover:bg-brand-deep"
          >
            {primary.label}
            <Icon name="arrowRight" />
          </Link>
          {secondary ? (
            <Link
              to={secondary.to}
              className="inline-flex min-h-[2.75rem] items-center rounded-[4px] border border-ink/25 bg-white px-4 text-[0.9375rem] font-medium text-ink transition-colors hover:border-ink/60"
            >
              {secondary.label}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
