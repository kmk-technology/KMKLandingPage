import { useRef } from "react";
import { Link } from "react-router-dom";
import { benefits, clientCount, corporateClients, medicalClients } from "../../content/site";
import { useLang } from "../../i18n/context";
import { usePageMotion } from "../../components/site/motion";
import SiteLayout, { PageHero } from "../../components/site/SiteLayout";
import { BigStats, cells, CenterCta, SectionHead, sectionY, Statement } from "../../components/site/blocks";
import { ArrowLink, btn } from "../../components/home/ui";

/*
 * Clients: the hero; the proof of trust as one centred sentence; the client base in very large
 * figures; every logo on two running rows of bordered cells; the enterprise clients and the
 * healthcare providers as hairline logo grids; why clients work with KMK as text cells; and the
 * centred call to action.
 */
export default function ClientsPage() {
  const { t, lang } = useLang();
  const vi = lang === "vi";
  const root = useRef<HTMLDivElement>(null);
  usePageMotion(root, [lang]);

  const logos = [...corporateClients, ...medicalClients];

  return (
    <SiteLayout
      title={vi ? "Khách hàng | KMK Technology" : "Clients | KMK Technology"}
      description={
        vi
          ? `${clientCount}+ doanh nghiệp và cơ sở y tế tin dùng giải pháp của KMK Technology.`
          : `${clientCount}+ businesses and healthcare providers trust KMK Technology.`
      }
    >
      <div ref={root}>
        <PageHero
          tag={vi ? "Khách hàng" : "Clients"}
          title={
            vi ? (
              <>
                Khách hàng & <span className="text-brand">đối tác tin cậy</span>
              </>
            ) : (
              <>
                Clients & <span className="text-brand">trusted partners</span>
              </>
            )
          }
          sub={
            vi
              ? `Hơn ${clientCount} doanh nghiệp và cơ sở y tế đang vận hành cùng phần mềm của KMK Technology.`
              : `More than ${clientCount} businesses and healthcare providers run on KMK Technology software.`
          }
          actions={
            <>
              <Link to="/contact" className={btn("solid")}>
                {vi ? "Trở thành khách hàng" : "Become a client"}
              </Link>
              <Link to="/product/medifam" className={btn("line")}>
                {vi ? "Tìm hiểu Medifam" : "About Medifam"}
              </Link>
            </>
          }
        />

        <Statement>
          {vi
            ? "Niềm tin từ các doanh nghiệp hàng đầu và sự lựa chọn của hàng loạt cơ sở y tế uy tín là minh chứng rõ ràng nhất cho chất lượng KMK mang lại."
            : "The trust of leading companies and the choice of many respected healthcare providers are the clearest proof of the quality KMK delivers."}
        </Statement>

        {/* ================= the client base in figures ================= */}
        <section aria-labelledby="num-title" className={sectionY}>
          <div className="shell">
            <SectionHead
              id="num-title"
              tag={vi ? "Được tin dùng" : "Trusted by"}
              title={
                vi ? (
                  <>
                    Đồng hành cùng đội ngũ <span className="text-brand">khách hàng đã tin chọn.</span>
                  </>
                ) : (
                  <>
                    Work with the team <span className="text-brand">clients already trust.</span>
                  </>
                )
              }
              lead={
                vi
                  ? "Từ bệnh viện, phòng khám đến doanh nghiệp sản xuất và bán lẻ, mỗi dự án đều bắt đầu từ kinh nghiệm thực tế."
                  : "From hospitals and clinics to manufacturers and retailers, every project starts from real experience."
              }
            />
            <BigStats
              items={[
                {
                  value: clientCount,
                  suffix: "+",
                  label: vi ? "Khách hàng" : "Clients",
                  text: vi ? "Doanh nghiệp và cơ sở y tế." : "Businesses and healthcare providers.",
                },
                {
                  value: medicalClients.length,
                  label: vi ? "Cơ sở y tế" : "Healthcare providers",
                  text: vi ? "Vận hành trên Medifam." : "Running on Medifam.",
                },
                {
                  value: corporateClients.length,
                  label: vi ? "Doanh nghiệp" : "Enterprises",
                  text: vi ? "ERP, phần mềm và chuyển đổi số." : "ERP, software and digital transformation.",
                },
                {
                  value: 11,
                  suffix: "+",
                  label: vi ? "Năm kinh nghiệm" : "Years of experience",
                  text: vi ? "Kế thừa từ DASolution." : "Carried over from DASolution.",
                },
              ]}
            />
          </div>
        </section>

        {/* ================= every logo, two running rows of bordered cells ================= */}
        <section data-glide="off" aria-label={vi ? "Logo khách hàng" : "Client logos"} className="border-y border-ink/[0.12]">
          {[0, 1].map((row) => {
            const list = logos.filter((_, i) => i % 2 === row);
            return (
              <div
                key={row}
                className={`overflow-hidden ${row ? "border-t border-ink/[0.12]" : ""} [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]`}
              >
                <ul
                  className="flex w-max animate-marquee hover:[animation-play-state:paused]"
                  style={{
                    ["--marquee-duration" as string]: row ? "70s" : "90s",
                    animationDirection: row ? "reverse" : "normal",
                  }}
                >
                  {[...list, ...list].map((c, i) => (
                    <li
                      key={i}
                      aria-hidden={i >= list.length}
                      className="grid h-[5.5rem] w-[15rem] shrink-0 place-items-center border-r border-ink/[0.12] px-8"
                    >
                      <img
                        src={c.logo}
                        alt={i < list.length ? c.name : ""}
                        loading="lazy"
                        className="max-h-12 max-w-full object-contain"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>

        {/* ================= enterprise clients ================= */}
        <section aria-labelledby="ent-title" className={sectionY}>
          <div className="shell">
            <SectionHead
              id="ent-title"
              tag={vi ? "Doanh nghiệp" : "Enterprise"}
              title={
                vi ? (
                  <>
                    Doanh nghiệp <span className="text-brand">tin chọn KMK</span>
                  </>
                ) : (
                  <>
                    Businesses that <span className="text-brand">choose KMK</span>
                  </>
                )
              }
            />
            <ul className={`cl-grid mt-12 grid grid-cols-2 lg:grid-cols-4 ${cells}`}>
              {corporateClients.map((c) => (
                <li key={c.name} className="cl-logo group bg-white p-3">
                  <div className="relative aspect-[3/2] overflow-hidden">
                    <img
                      src={c.logo}
                      alt={c.name}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain p-[clamp(1.5rem,3.5vw,2.75rem)] transition-transform duration-700 ease-out-expo group-hover:scale-[1.06]"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= healthcare providers on a grey band ================= */}
        <section aria-labelledby="med-title" className={`bg-[#f5f6f8] ${sectionY}`}>
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHead
                id="med-title"
                tag={vi ? "Y tế" : "Healthcare"}
                title={
                  vi ? (
                    <>
                      Cơ sở y tế <span className="text-brand">tin dùng Medifam</span>
                    </>
                  ) : (
                    <>
                      Healthcare providers <span className="text-brand">on Medifam</span>
                    </>
                  )
                }
              />
              <span className="fade">
                <ArrowLink to="/product/medifam">{vi ? "Tìm hiểu Medifam" : "About Medifam"}</ArrowLink>
              </span>
            </div>
            <ul className={`cl-grid mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 ${cells}`}>
              {medicalClients.map((c) => (
                <li
                  key={c.name}
                  title={c.name}
                  className="cl-logo group aspect-[3/2] bg-white p-[clamp(1rem,2vw,1.5rem)] transition-colors duration-300 hover:bg-[#f7faff]"
                >
                  <img src={c.logo} alt={c.name} loading="lazy" className="h-full w-full object-contain" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= why clients work with KMK ================= */}
        <section aria-labelledby="why-title" className={sectionY}>
          <div className="shell">
            <SectionHead
              id="why-title"
              tag={vi ? "Vì sao chọn KMK" : "Why KMK"}
              title={
                vi ? (
                  <>
                    Lợi ích khi hợp tác <span className="text-brand">cùng KMK</span>
                  </>
                ) : (
                  <>
                    What clients gain <span className="text-brand">working with KMK</span>
                  </>
                )
              }
              lead={
                vi
                  ? "Những kết quả khách hàng nhận được sau khi đưa giải pháp của KMK vào vận hành."
                  : "The results clients see once KMK's solutions are running in their operations."
              }
            >
              <Link to="/contact" className={btn("solid")}>
                {vi ? "Trao đổi với KMK" : "Talk to KMK"}
              </Link>
            </SectionHead>
            <ul className={`fade-group mt-12 grid md:grid-cols-2 ${cells}`}>
              {benefits.map((b, i) => (
                <li key={b.title.en} className="group grid gap-6 bg-[#f5f6f8]/60 p-[clamp(1.5rem,3vw,2.25rem)] sm:grid-cols-[1fr_9rem]">
                  <div>
                    <span className="text-[0.75rem] font-semibold uppercase text-ink/55">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 font-display text-[clamp(1.3rem,1.15rem+0.5vw,1.6rem)] font-normal leading-[1.25] text-ink">
                      {t(b.title)}
                    </h3>
                    <p className="mt-3 text-[0.9375rem] leading-[1.7] text-ink/65">{t(b.body)}</p>
                  </div>
                  {i < 4 ? (
                    <div aria-hidden="true" className="hidden aspect-square overflow-hidden rounded-[0.5rem] bg-white sm:block">
                      <img
                        src={`/benefits/${i + 1}.webp`}
                        width={1254}
                        height={1254}
                        alt=""
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.06]"
                      />
                    </div>
                  ) : null}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CenterCta
          title={vi ? "Trở thành khách hàng tiếp theo của KMK" : "Become KMK's next client"}
          text={
            vi
              ? "Chia sẻ nhu cầu của bạn, đội ngũ KMK sẽ tư vấn giải pháp phù hợp."
              : "Tell us what you need and the KMK team will suggest the right solution."
          }
          primary={{ to: "/contact", label: vi ? "Liên hệ tư vấn" : "Contact us" }}
          secondary={{ to: "/products", label: vi ? "Xem sản phẩm" : "See products" }}
        />
      </div>
    </SiteLayout>
  );
}
