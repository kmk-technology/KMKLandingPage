import { Fragment, useRef } from "react";
import { Link } from "react-router-dom";
import { about, platformGroups, products, services, strengths } from "../../content/site";
import { useLang } from "../../i18n/context";
import { usePageMotion } from "../../components/site/motion";
import SiteLayout, { PageHero } from "../../components/site/SiteLayout";
import {
  BigStats,
  cells,
  CenterCta,
  greyBand,
  SectionHead,
  sectionY,
  Statement,
} from "../../components/site/blocks";
import { btn } from "../../components/home/ui";

/*
 * Technology: the hero; the Medifam result as one centred sentence; the stack in very large
 * figures; the four strengths around the KMK mark, then as cells; how the pieces fit together
 * (industries, KMK, platforms, services) as a light diagram; every platform with its tools on
 * the grey band; and the centred call to action.
 */

/** A short downward connector between diagram rows. */
function Down() {
  return (
    <span aria-hidden="true" className="mx-auto block h-9 w-px bg-brand/35">
      <span className="relative left-1/2 top-full block h-0 w-0 -translate-x-1/2 border-x-[4px] border-t-[6px] border-x-transparent border-t-brand/60" />
    </span>
  );
}

export default function TechnologyPage() {
  const { t, lang } = useLang();
  const vi = lang === "vi";
  const root = useRef<HTMLDivElement>(null);
  usePageMotion(root, [lang]);

  const total = platformGroups.reduce((n, g) => n + g.items.length, 0);
  const nodes = [
    "left-1/2 top-[12%]",
    "left-[88%] top-1/2",
    "left-1/2 top-[88%]",
    "left-[12%] top-1/2",
  ];
  const box = "rounded-[0.5rem] border border-ink/[0.1] bg-white px-4 py-3.5";

  return (
    <SiteLayout
      title={vi ? "Công nghệ | KMK Technology" : "Technology | KMK Technology"}
      description={
        vi
          ? "Giải pháp đột phá & thế mạnh cạnh tranh của KMK Technology: không chỉ cung cấp phần mềm, mà mang đến một giải pháp số hóa 360 độ."
          : "KMK Technology's breakthrough solutions and competitive strengths: not just software, but a 360-degree digitalisation solution."
      }
    >
      <div ref={root}>
        <PageHero
          tag={vi ? "Công nghệ" : "Technology"}
          title={
            vi ? (
              <>
                Giải pháp đột phá & <span className="text-brand">thế mạnh cạnh tranh</span>
              </>
            ) : (
              <>
                Breakthrough solutions & <span className="text-brand">competitive strengths</span>
              </>
            )
          }
          sub={t(strengths.lead)}
          actions={
            <>
              <Link to="/contact" className={btn("solid")}>
                {vi ? "Liên hệ KMK" : "Talk to KMK"}
              </Link>
              <a href="#stack" className={btn("line")}>
                {vi ? "Xem hệ sinh thái" : "Explore the stack"}
              </a>
            </>
          }
        />

        <Statement>{t(strengths.proof)}</Statement>

        {/* ================= the stack in figures ================= */}
        <section aria-labelledby="num-title" className={sectionY}>
          <div className="shell">
            <SectionHead
              id="num-title"
              tag={vi ? "Năng lực" : "Capability"}
              title={
                vi ? (
                  <>
                    Một đối tác cho <span className="text-brand">toàn bộ công nghệ.</span>
                  </>
                ) : (
                  <>
                    One partner for <span className="text-brand">the whole stack.</span>
                  </>
                )
              }
              lead={
                vi
                  ? "Từ ERP, web và di động đến dữ liệu, cloud và AI, đội ngũ KMK chọn công nghệ phù hợp với bài toán của bạn."
                  : "From ERP, web and mobile to data, cloud and AI, the KMK team picks the technology that fits your problem."
              }
            />
            <BigStats
              items={[
                {
                  value: total,
                  label: vi ? "Công nghệ" : "Technologies",
                  text: vi ? "Được dùng trong các dự án của KMK." : "Used in KMK projects.",
                },
                {
                  value: platformGroups.length,
                  label: vi ? "Nền tảng" : "Platforms",
                  text: vi ? "Từ ERP, web đến cloud và AI." : "From ERP and web to cloud and AI.",
                },
                {
                  value: 11,
                  suffix: "+",
                  label: vi ? "Năm kinh nghiệm" : "Years of experience",
                  text: vi ? "Kế thừa từ DASolution." : "Carried over from DASolution.",
                },
                {
                  value: 360,
                  suffix: "°",
                  label: vi ? "Số hóa" : "Digitalisation",
                  text: vi ? "Không chỉ phần mềm, cả hành trình." : "Not just software, the whole journey.",
                },
              ]}
            />
          </div>
        </section>

        {/* ================= four strengths around the mark ================= */}
        <section aria-labelledby="str-title" className={`border-t border-ink/[0.08] ${sectionY}`}>
          <div className="shell">
            <SectionHead
              id="str-title"
              tag={vi ? "Thế mạnh" : "Strengths"}
              title={
                vi ? (
                  <>
                    Bốn thế mạnh, <span className="text-brand">một giải pháp.</span>
                  </>
                ) : (
                  <>
                    Four strengths, <span className="text-brand">one solution.</span>
                  </>
                )
              }
              lead={
                vi
                  ? "Mỗi thế mạnh bổ trợ cho nhau, cùng xoay quanh một mục tiêu: vận hành đơn giản hơn."
                  : "Each strength supports the others, all around one goal: simpler operations."
              }
            />

            <div aria-hidden="true" className="fade relative mx-auto mt-12 aspect-square w-full max-w-[34rem]">
              <span className="absolute inset-[12%] rounded-full border border-dashed border-brand/35 [animation:spin_90s_linear_infinite] motion-reduce:[animation:none]" />
              <span className="absolute inset-[30%] rounded-full bg-[radial-gradient(circle,rgba(35,121,229,0.12),transparent_70%)]" />
              <span className="absolute left-1/2 top-1/2 grid aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ink/[0.08] bg-white shadow-[0_18px_40px_-18px_rgba(20,60,140,0.45)]">
                <img src="/logo/kmk/logo-mark-hd.png" alt="" className="w-[46%]" />
              </span>
              {strengths.items.map((s, i) => (
                <span
                  key={s.en}
                  className={`absolute grid aspect-square w-[clamp(6.25rem,25%,8.5rem)] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-ink/[0.1] bg-white p-3 text-center ${nodes[i]}`}
                >
                  <span>
                    <span className="block text-[0.625rem] font-semibold uppercase text-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-1 block text-[0.75rem] font-semibold leading-tight text-ink sm:text-[0.8125rem]">
                      {t(s)}
                    </span>
                  </span>
                </span>
              ))}
            </div>

            <ul className={`fade-group mt-12 grid sm:grid-cols-2 lg:grid-cols-4 ${cells}`}>
              {strengths.items.map((s, i) => (
                <li key={s.en} className="group flex flex-col bg-[#f5f6f8]/60 p-6">
                  <span className="text-[0.75rem] font-semibold uppercase text-ink/55">
                    {vi ? "Thế mạnh" : "Strength"} {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 min-h-[2.6em] font-display text-[1.3125rem] font-normal leading-[1.25] text-ink">
                    {t(s)}
                  </h3>
                  <div className="mt-6 aspect-[4/3] overflow-hidden rounded-[0.5rem] bg-white">
                    <img
                      src={`/strengths/${i + 1}.webp`}
                      alt=""
                      width={1448}
                      height={1086}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= how it fits together ================= */}
        <section aria-labelledby="fit-title" className={`border-t border-ink/[0.08] ${sectionY}`}>
          <div className="shell">
            <SectionHead
              id="fit-title"
              tag={vi ? "Kiến trúc" : "Architecture"}
              title={
                vi ? (
                  <>
                    Mọi thứ <span className="text-brand">kết nối với nhau.</span>
                  </>
                ) : (
                  <>
                    How it all <span className="text-brand">fits together.</span>
                  </>
                )
              }
              lead={
                vi
                  ? "Lĩnh vực của bạn ở trên, nền tảng công nghệ ở dưới, KMK ở giữa: thiết kế, xây dựng và vận hành cả hệ thống."
                  : "Your industry on top, the platforms underneath and KMK in the middle: designing, building and running the whole system."
              }
            />

            <div className="fade mt-12 grid gap-4 rounded-[1rem] border border-ink/[0.08] bg-[linear-gradient(180deg,#f4f8ff,#eaf2ff)] p-[clamp(1rem,3vw,2.25rem)] lg:grid-cols-[1fr_15rem]">
              <div>
                <p className="mb-3 text-[0.6875rem] font-semibold uppercase text-ink/55">
                  {vi ? "Doanh nghiệp của bạn" : "Your business"}
                </p>
                <ul className="grid gap-3 sm:grid-cols-3">
                  {about.industries.map((x) => (
                    <li key={x.en} className={`${box} text-[0.9375rem] font-semibold text-ink`}>
                      {t(x)}
                    </li>
                  ))}
                </ul>
                <Down />
                <div className="mt-2 flex flex-wrap items-center justify-between gap-4 rounded-[0.75rem] bg-[linear-gradient(120deg,#1b68cc,#2379e5)] px-[clamp(1.25rem,3vw,2.25rem)] py-[clamp(1.25rem,3vw,2rem)] text-white shadow-[0_24px_50px_-28px_rgba(27,104,204,0.9)]">
                  <div>
                    <p className="font-display text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] font-medium leading-none">
                      KMK Technology
                    </p>
                    <p className="mt-2 text-[0.9375rem] text-white/85">
                      {vi ? "Phân tích, thiết kế, xây dựng và vận hành." : "Analysis, design, build and operation."}
                    </p>
                  </div>
                  <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-[0.8125rem] font-medium ring-1 ring-white/30">
                    {products.map((p, i) => (
                      <Fragment key={p.key}>
                        {i ? " · " : ""}
                        {p.name === "MEDIFAM" ? "Medifam" : p.name}
                      </Fragment>
                    ))}
                  </span>
                </div>
                <Down />
                <ul className="mt-2 grid grid-cols-2 gap-3 rounded-[0.75rem] border border-ink/[0.08] bg-white/60 p-3 md:grid-cols-3">
                  {platformGroups.map((g) => (
                    <li key={g.title.en} className={`${box} flex items-baseline justify-between gap-2`}>
                      <span className="text-[0.875rem] font-semibold leading-snug text-ink">{t(g.title)}</span>
                      <span className="shrink-0 text-[0.75rem] text-ink/45">{g.items.length}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <aside className="rounded-[0.75rem] border border-ink/[0.08] bg-white/60 p-3">
                <p className="px-1 pb-3 pt-1 text-[0.6875rem] font-semibold uppercase text-ink/55">
                  {vi ? "Dịch vụ đi kèm" : "Services alongside"}
                </p>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {services.map((s) => (
                    <li key={s.key} className={box}>
                      <span className="block text-[0.875rem] font-semibold text-ink">{t(s.title)}</span>
                      <span className="mt-0.5 block text-[0.8125rem] text-ink/55">{t(s.short)}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            </div>
          </div>
        </section>

        {/* ================= every platform with its tools ================= */}
        <section id="stack" aria-labelledby="pf-title" className={`scroll-mt-24 ${greyBand}`}>
          <div className="shell">
            <SectionHead
              id="pf-title"
              tag={vi ? "Hệ sinh thái" : "Ecosystem"}
              title={
                vi ? (
                  <>
                    Hệ sinh thái <span className="text-brand">công nghệ đa dạng</span>
                  </>
                ) : (
                  <>
                    A diverse <span className="text-brand">technology ecosystem</span>
                  </>
                )
              }
              lead={
                vi
                  ? `${total} công nghệ trên ${platformGroups.length} nền tảng, từ ERP, web, di động đến cloud và AI.`
                  : `${total} technologies across ${platformGroups.length} platforms, from ERP, web and mobile to cloud and AI.`
              }
            />

            <div className="mt-14 space-y-12">
              {platformGroups.map((g) => (
                <div key={g.title.en} className="fade border-t border-ink/[0.12] pt-[clamp(1.5rem,3vw,2.25rem)]">
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                    <div>
                      <h3 className="font-display text-[1.375rem] font-normal leading-[1.3] text-ink">{t(g.title)}</h3>
                      <p className="mt-1.5 text-[0.9375rem] leading-[1.7] text-ink/60">{t(g.benefit)}</p>
                    </div>
                    <span className="inline-flex h-[1.375rem] items-center rounded-[4px] border border-ink/25 px-1.5 text-[0.6875rem] font-semibold uppercase leading-none text-ink">
                      {g.items.length} {vi ? "công nghệ" : "tools"}
                    </span>
                  </div>
                  <ul className={`tech-grid mt-6 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 ${cells}`}>
                    {g.items.map((it) => (
                      <li
                        key={it.name}
                        className="tech-cell group flex aspect-square flex-col items-center justify-center gap-2.5 bg-white p-2 text-center transition-colors duration-500 hover:bg-brand-tint"
                      >
                        <img
                          src={it.icon}
                          alt=""
                          loading="lazy"
                          className="h-9 w-9 object-contain transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5 group-hover:scale-110"
                        />
                        <span className="line-clamp-2 text-[0.8125rem] leading-snug text-ink/75">{it.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CenterCta
          title={vi ? "Cùng xây dựng hệ thống tiếp theo của bạn" : "Let's build your next system together"}
          text={
            vi
              ? "Đội ngũ KMK sẽ đề xuất nền tảng và kiến trúc phù hợp với nhu cầu và ngân sách của bạn."
              : "The KMK team will suggest the platform and architecture that fit your needs and budget."
          }
          primary={{ to: "/contact", label: vi ? "Liên hệ KMK" : "Talk to KMK" }}
          secondary={{ to: "/products", label: vi ? "Xem sản phẩm" : "See products" }}
        />
      </div>
    </SiteLayout>
  );
}
