import { Fragment } from "react";
import { about, clientCount, company, corporateClients, medicalClients, platformGroups } from "../../content/site";
import { useLang } from "../../i18n/context";
import { h2Cls, Tag } from "./ui";

/*
 * Clients: a full-width brand-blue band. A large heading, then a grid of translucent cards -
 * the motto and the vision as large quotes, big white figures with small uppercase captions,
 * and a team photo - and to close, the slogan in very large type running between hairlines over a ticker
 * of real figures.
 */
export default function Trust() {
  const { t, lang } = useLang();
  const vi = lang === "vi";
  const cell = "rounded-[0.5rem] bg-white/[0.12] p-[clamp(1.25rem,2.2vw,1.75rem)]";
  const big = "font-display text-[clamp(3.5rem,2.5rem+3.6vw,6rem)] font-normal leading-none";
  const cap = "text-[0.75rem] font-semibold uppercase text-white/85";

  const techs = platformGroups.reduce((n, g) => n + g.items.length, 0);
  const facts = vi
    ? [
        `Khách hàng tin dùng KMK: ${clientCount}+`,
        `Cơ sở y tế dùng Medifam: ${medicalClients.length}`,
        `Khách hàng doanh nghiệp: ${corporateClients.length}`,
        "Năm kinh nghiệm: 11+",
        `Công nghệ trong dự án: ${techs}`,
        "Thành lập: 11/2022",
      ]
    : [
        `Clients that trust KMK: ${clientCount}+`,
        `Healthcare providers on Medifam: ${medicalClients.length}`,
        `Enterprise clients: ${corporateClients.length}`,
        "Years of experience: 11+",
        `Technologies in our projects: ${techs}`,
        "Founded: 11/2022",
      ];
  const slogan = vi ? "Đơn giản hóa doanh nghiệp" : "Simplify your business";
  /** the KMK mark in white with its letters cut through to the blue (grey, inverted and
   *  brightened, then screened onto the band), used between the running items */
  const mark = (cls: string) => (
    <img src="/logo/kmk/logo-mark-hd.png" alt="" className={`shrink-0 mix-blend-screen [filter:grayscale(1)_invert(1)_brightness(2)] ${cls}`} />
  );

  return (
    <section data-theme="blue" aria-labelledby="trust-title" className="overflow-hidden bg-brand text-white">
      <div className="shell pb-[clamp(3.5rem,8vh,5rem)] pt-[clamp(4.5rem,12vh,7.5rem)]">
        <Tag tone="blue">{vi ? "Khách hàng" : "Clients"}</Tag>
        <h2 id="trust-title" className={`${h2Cls} mt-5 max-w-[22ch]`}>
          {vi
            ? "Đối tác công nghệ của phòng khám, bệnh viện và doanh nghiệp"
            : "The technology partner for clinics, hospitals and enterprises"}
        </h2>

        <div className="fade-group mt-12 grid gap-5 lg:grid-cols-2">
          <figure className={`${cell} flex min-h-[20rem] flex-col justify-between lg:row-span-2`}>
            <blockquote className="font-display text-[clamp(1.6rem,1.2rem+1.5vw,2.5rem)] font-normal leading-[1.2]">
              “{company.motto}.”
              <span className="mt-4 block text-[0.6em] leading-[1.35] text-white/80">
                {vi
                  ? "Niềm tin của khách hàng là thước đo cho mỗi dịch vụ chúng tôi làm ra."
                  : "Our clients' trust is the measure of every service we deliver."}
              </span>
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-3 text-[0.875rem]">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white">
                <img src="/logo/kmk/logo-mark-hd.png" alt="" className="h-5 w-auto" />
              </span>
              <span>
                <b className="font-semibold">KMK Technology</b>, {vi ? "phương châm" : "motto"}
              </span>
            </figcaption>
          </figure>

          <div className={`${cell} relative flex min-h-[11rem] flex-col justify-between overflow-hidden`}>
            <p className={big}>
              <span data-count={clientCount}>{clientCount}</span>+
            </p>
            <p className={`${cap} mt-6`}>{vi ? "Khách hàng tin dùng KMK" : "Clients trust KMK"}</p>
            <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full opacity-60 [background-image:radial-gradient(rgba(255,255,255,0.7)_1.2px,transparent_1.4px)] [background-size:9px_9px] [mask-image:radial-gradient(circle,black_45%,transparent_70%)]" />
          </div>

          <figure className={`${cell} flex min-h-[11rem] flex-col justify-between`}>
            <blockquote className="font-display text-[clamp(1.3rem,1.05rem+0.9vw,1.875rem)] font-normal leading-[1.25]">
              “{t(about.vision.title)}.”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 text-[0.875rem]">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-white">
                <img src="/logo/kmk/logo-mark-hd.png" alt="" className="h-5 w-auto" />
              </span>
              <span>
                <b className="font-semibold">KMK Technology</b>, {t(about.vision.label).toLowerCase()}
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="fade-group mt-5 grid gap-5 md:grid-cols-3">
          <div className={`${cell} flex min-h-[13rem] flex-col justify-between`}>
            <p className={big}>
              <span data-count="11">11</span>+
            </p>
            <p className={`${cap} mt-6`}>{vi ? "Năm kinh nghiệm, kế thừa DASolution" : "Years of experience, from DASolution"}</p>
          </div>
          <div className="min-h-[13rem] overflow-hidden rounded-[0.5rem]">
            <img
              src="/home/kmk-team-polo.webp"
              width={1672}
              height={941}
              alt={vi ? "Đội ngũ KMK Technology" : "The KMK Technology team"}
              loading="lazy"
              className="h-full w-full object-cover object-[center_35%]"
            />
          </div>
          <div className={`${cell} flex min-h-[13rem] flex-col justify-between`}>
            <p className={big}>
              <span data-count={medicalClients.length}>{medicalClients.length}</span>
            </p>
            <p className={`${cap} mt-6`}>{vi ? "Cơ sở y tế dùng Medifam" : "Healthcare providers on Medifam"}</p>
          </div>
        </div>

      </div>

      {/* the slogan, very large, running sideways; a ticker of figures under it */}
      <div aria-hidden="true" className="select-none border-b border-white/30">
        <div className="overflow-hidden border-t border-white/30">
          <div className="flex w-max animate-marquee items-center bg-brand [--marquee-duration:38s]">
            {[0, 1, 2, 3].map((k) => (
              <span key={k} className="flex shrink-0 items-center">
                <span className="whitespace-nowrap px-[clamp(1rem,2.5vw,2.5rem)] font-display text-[clamp(4rem,1.6rem+8vw,9.5rem)] font-bold uppercase leading-[1.08]">
                  {slogan}
                </span>
                {mark("h-[clamp(2.5rem,1rem+4vw,5rem)] w-auto opacity-90")}
              </span>
            ))}
          </div>
        </div>
        <div className="overflow-hidden border-t border-white/30">
          <div className="flex w-max animate-marquee items-center bg-brand py-3 [--marquee-duration:60s] [animation-direction:reverse]">
            {[0, 1].map((k) => (
              <span key={k} className="flex shrink-0 items-center">
                {facts.map((x) => (
                  <Fragment key={x}>
                    <span className="whitespace-nowrap px-[clamp(1.25rem,2.5vw,2.25rem)] text-[0.75rem] font-semibold uppercase text-white/90">
                      {x}
                    </span>
                    {mark("h-4 w-auto")}
                  </Fragment>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
