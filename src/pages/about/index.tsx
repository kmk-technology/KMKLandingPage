import { Fragment, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { about, clientCount, company, history, team } from "../../content/site";
import { useLang } from "../../i18n/context";
import { usePageMotion } from "../../components/site/motion";
import SiteLayout, { PageHero } from "../../components/site/SiteLayout";
import { sectionY } from "../../components/site/blocks";
import { ArrowLink, btn, Tag } from "../../components/home/ui";

/*
 * About (company page): the hero with one call to action; a centred statement of who KMK is,
 * with the industries picked out in blue; the story as three hairline cells; mission and vision
 * beside the lobby photo on a grey band; the core values under a centred heading; the team
 * (hidden for now); and a full-width blue "get in touch" band.
 */
/** The team section is hidden for now; set to true to show it again. */
const SHOW_TEAM = false;

/** Hairline grid: each cell draws its own right and bottom rule, so open rows stay clean. */
const cells =
  "border-l border-t border-ink/[0.12] [&>*]:border-b [&>*]:border-r [&>*]:border-ink/[0.12]";
const h2 =
  "reveal-h font-display text-[clamp(2rem,1.4rem+2.2vw,3.25rem)] font-normal leading-[1.12] text-ink";

/** Wraps each listed term found in the text (any case) in a blue span. */
function highlight(text: string, terms: string[]): ReactNode {
  const parts: ReactNode[] = [];
  let rest = text;
  let key = 0;
  for (;;) {
    const lower = rest.toLowerCase();
    let at = -1;
    let hit = "";
    for (const term of terms) {
      const i = lower.indexOf(term.toLowerCase());
      if (i !== -1 && (at === -1 || i < at)) {
        at = i;
        hit = term;
      }
    }
    if (at === -1) break;
    parts.push(<Fragment key={key++}>{rest.slice(0, at)}</Fragment>);
    parts.push(
      <span key={key++} className="text-brand">
        {rest.slice(at, at + hit.length)}
      </span>,
    );
    rest = rest.slice(at + hit.length);
  }
  parts.push(<Fragment key={key++}>{rest}</Fragment>);
  return parts;
}

export default function AboutPage() {
  const { t, lang } = useLang();
  const vi = lang === "vi";
  const root = useRef<HTMLDivElement>(null);
  usePageMotion(root, [lang]);

  const initials = (name: string) =>
    name
      .split(" ")
      .slice(-2)
      .map((w) => w[0])
      .join("");

  const values = [
    {
      img: "/about/value-1.webp",
      title: t(about.values[0]),
      line: vi
        ? "Không ngừng đổi mới để vượt qua các tiêu chuẩn ngành."
        : "Always innovating to go beyond industry standards.",
    },
    {
      img: "/about/value-2.webp",
      title: t(about.values[1]),
      line: vi
        ? "Giải pháp đáng tin cậy, quan hệ đối tác lâu dài."
        : "Reliable solutions and long-term partnerships.",
    },
    {
      img: "/about/value-3.webp",
      title: t(about.values[2]),
      line: vi
        ? "Giúp doanh nghiệp phát huy hết tiềm năng của mình."
        : "Helping businesses reach their full potential.",
    },
  ];

  const figures = [
    { value: "11+", label: vi ? "Năm kinh nghiệm" : "Years of experience" },
    { value: "2022", label: vi ? "Năm thành lập KMK" : "KMK founded" },
    { value: `${clientCount}+`, label: vi ? "Khách hàng tin dùng" : "Clients served" },
  ];

  return (
    <SiteLayout
      title={vi ? "Về chúng tôi | KMK Technology" : "About us | KMK Technology"}
      description={`${t(about.intro)} ${t(about.heritage)}`}
    >
      <div ref={root}>
        <PageHero
          tag={vi ? "Công ty" : "Company"}
          title={
            vi ? (
              <>
                Về <span className="text-brand">KMK Technology</span>
              </>
            ) : (
              <>
                About <span className="text-brand">KMK Technology</span>
              </>
            )
          }
          sub={t(about.intro)}
          actions={
            <>
              <Link to="/contact" className={btn("solid")}>
                {vi ? "Liên hệ chúng tôi" : "Contact us"}
              </Link>
              <ArrowLink to="/clients">{vi ? "Khách hàng" : "Our clients"}</ArrowLink>
            </>
          }
        />

        {/* ================= who we are: a centred statement ================= */}
        <section aria-labelledby="who-title" className={sectionY}>
          <div className="shell text-center">
            <h2 id="who-title" className={h2}>
              {vi ? "Chúng tôi là ai" : "Who we are"}
            </h2>
            <p className="fade mx-auto mt-8 max-w-[54rem] font-display text-[clamp(1.25rem,1.05rem+0.7vw,1.625rem)] font-normal leading-[1.55] text-ink/80">
              {t(about.heritage)}{" "}
              {highlight(t(about.manifesto), about.industries.map((x) => t(x)))}
            </p>
            <dl className={`fade-group mx-auto mt-14 grid max-w-[60rem] sm:grid-cols-3 ${cells}`}>
              {figures.map((f) => (
                <div key={f.label} className="px-6 py-8">
                  <dt className="text-[0.75rem] font-semibold uppercase text-ink/55">{f.label}</dt>
                  <dd className="mt-3 font-display text-[clamp(2.25rem,1.8rem+1.4vw,3rem)] font-normal leading-none text-brand">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ================= our story: three milestones ================= */}
        <section aria-labelledby="story-title" className={`border-t border-ink/[0.08] ${sectionY}`}>
          <div className="shell">
            <div className="grid gap-6 md:grid-cols-[1fr_minmax(0,28rem)] md:items-end">
              <h2 id="story-title" className={h2}>
                {vi ? "Câu chuyện " : "Our "}
                <span className="text-brand">{vi ? "của chúng tôi" : "story"}</span>
              </h2>
              <p className="fade text-[1.0625rem] leading-[1.7] text-ink/65">
                {vi
                  ? "Từ nền tảng hơn một thập kỷ của DASolution đến những sản phẩm được thị trường tin dùng."
                  : "From more than a decade at DASolution to products the market trusts."}
              </p>
            </div>
            <ol className={`fade-group mt-12 grid md:grid-cols-3 ${cells}`}>
              {history.map((h, i) => (
                <li key={h.year} className="flex flex-col p-7 lg:p-9">
                  <span className="text-[0.75rem] font-semibold uppercase text-ink/50">
                    {vi ? "Giai đoạn" : "Stage"} {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-4 font-display text-[clamp(2.25rem,1.8rem+1.4vw,3rem)] font-normal leading-none text-brand">
                    {h.year}
                  </span>
                  <h3 className="mt-8 text-[1.1875rem] font-semibold text-ink">{t(h.title)}</h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink/65">{t(h.body)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= mission & vision, beside the lobby ================= */}
        <section aria-labelledby="mv-title" className={`bg-[#f5f6f8] ${sectionY}`}>
          <div className="shell">
            <h2 id="mv-title" className={`${h2} max-w-[22ch]`}>
              {vi ? "Sứ mệnh và " : "Mission and "}
              <span className="text-brand">{vi ? "tầm nhìn" : "vision"}</span>
            </h2>
            <div className={`fade-group mt-12 grid bg-white lg:grid-cols-[minmax(0,0.85fr)_1fr_1fr] ${cells}`}>
              <div className="aspect-[4/3] overflow-hidden lg:aspect-auto">
                <img
                  src="/about/lobby.webp"
                  alt={
                    vi
                      ? "Tường logo KMK Technology tại sảnh văn phòng"
                      : "The KMK Technology logo wall in the office lobby"
                  }
                  width={1122}
                  height={1402}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              {[about.mission, about.vision].map((m) => (
                <article key={t(m.label)} className="flex flex-col p-7 lg:p-9">
                  <div>
                    <Tag>{t(m.label)}</Tag>
                  </div>
                  <h3 className="mt-6 font-display text-[clamp(1.5rem,1.25rem+0.8vw,1.875rem)] font-normal leading-[1.2] text-ink">
                    {t(m.title)}
                  </h3>
                  <p className="mt-4 text-[0.9375rem] leading-[1.75] text-ink/65">{t(m.body)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= core values, centred ================= */}
        <section aria-labelledby="values-title" className={sectionY}>
          <div className="shell">
            <div className="text-center">
              <h2 id="values-title" className={h2}>
                {vi ? "Giá trị " : "Our "}
                <span className="text-brand">{vi ? "cốt lõi" : "values"}</span>
              </h2>
              <p className="fade mx-auto mt-5 max-w-[40rem] text-[1.0625rem] leading-[1.7] text-ink/65">
                {vi
                  ? `Những điều định hướng cách chúng tôi làm việc mỗi ngày: “${company.motto}”.`
                  : `What guides the way we work every day: “${company.motto}”.`}
              </p>
            </div>
            <ul className={`fade-group mt-14 grid md:grid-cols-3 ${cells}`}>
              {values.map((v, i) => (
                <li key={v.title} className="flex flex-col p-6 lg:p-8">
                  <div className="aspect-[4/3] overflow-hidden rounded-[0.5rem] bg-[#f5f6f8]">
                    <img
                      src={v.img}
                      alt=""
                      width={1448}
                      height={1086}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out-expo hover:scale-[1.04]"
                    />
                  </div>
                  <span className="mt-7 text-[0.75rem] font-semibold uppercase text-brand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-[1.375rem] font-normal leading-[1.25] text-ink">
                    {v.title}
                  </h3>
                  <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ink/65">{v.line}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= our team (hidden for now: set SHOW_TEAM to true) ================= */}
        {SHOW_TEAM ? (
          <section id="team" aria-labelledby="team-title" className={`border-t border-ink/[0.08] ${sectionY}`}>
            <div className="shell">
              <h2 id="team-title" className={`${h2} text-center`}>
                {vi ? "Đội ngũ của chúng tôi" : "Our team"}
              </h2>
              <ul className={`fade-group mt-12 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 ${cells}`}>
                {team.map((p, i) => (
                  <li key={p.name} className="flex flex-col items-center px-3 py-7 text-center">
                    <span
                      aria-hidden="true"
                      className={`grid h-14 w-14 place-items-center rounded-full text-[1rem] font-medium ${i === 0 ? "bg-brand text-white" : "bg-brand-tint text-brand"}`}
                    >
                      {initials(p.name)}
                    </span>
                    <span className="mt-3 block text-[0.9375rem] font-semibold leading-tight text-ink">{p.name}</span>
                    <span className="mt-1 block text-[0.8125rem] text-ink/55">{p.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {/* ================= get in touch: full-width blue band ================= */}
        <section
          aria-labelledby="touch-title"
          className="relative overflow-hidden bg-[linear-gradient(120deg,#1b68cc_0%,#2379e5_60%,#3b8cf0_100%)] text-white"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.18] [background-image:radial-gradient(rgba(255,255,255,0.9)_1px,transparent_1.2px)] [background-size:22px_22px]"
          />
          <div className="shell relative grid gap-8 py-[clamp(3.5rem,9vh,5.5rem)] md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <h2
                id="touch-title"
                className="reveal-h font-display text-[clamp(2.25rem,1.5rem+2.6vw,3.75rem)] font-normal leading-[1.05]"
              >
                {vi ? "Liên hệ với KMK" : "Get in touch"}
              </h2>
              <p className="fade mt-4 max-w-[38rem] text-[1.0625rem] leading-relaxed text-white/85">
                {vi
                  ? "Hãy cho chúng tôi biết bài toán của doanh nghiệp bạn, đội ngũ KMK sẽ phản hồi sớm."
                  : "Tell us about your business challenge and the KMK team will get back to you soon."}{" "}
                <a href={company.phoneHref} className="whitespace-nowrap underline decoration-white/40 underline-offset-4 hover:decoration-white">
                  {company.phoneDisplay}
                </a>
              </p>
            </div>
            <div className="fade flex flex-wrap gap-3">
              <Link to="/contact" className={btn("solid", "blue")}>
                {vi ? "Liên hệ ngay" : "Contact us"}
              </Link>
              <Link to="/products" className={btn("line", "blue")}>
                {vi ? "Xem sản phẩm" : "See products"}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </SiteLayout>
  );
}
