import { about } from "../../content/site";
import { useLang } from "../../i18n/context";
import { contactFor } from "../site/pages";
import { ArrowLink, h2Cls, Tag } from "./ui";

/*
 * "Why KMK": a two-line heading on the left (the second line in grey), a short paragraph on the
 * right, then one hairline box split into three cells - each with an illustration (4:3), a
 * title, a line of copy and uppercase links.
 */

export default function Pillars() {
  const { t, lang } = useLang();
  const vi = lang === "vi";

  const cells = [
    {
      title: vi ? "Phát triển phần mềm" : "Software Development",
      body: vi
        ? "Ứng dụng web và di động xây dựng riêng theo yêu cầu của từng doanh nghiệp."
        : "Web and mobile applications built to each business's own requirements.",
      links: [
        { to: contactFor("software"), label: vi ? "Gửi yêu cầu" : "Start a project" },
        { to: contactFor("outsourcing"), label: vi ? "Gia công phần mềm" : "Software outsourcing", accent: true },
      ],
      art: "/home/pillar-software.webp",
      alt: vi
        ? "Minh họa ứng dụng web và di động xây dựng theo yêu cầu"
        : "Illustration of custom web and mobile applications",
    },
    {
      title: vi ? "Tư vấn giải pháp ERP" : "ERP Consulting",
      body: vi
        ? "Tư vấn, triển khai và hỗ trợ vận hành Oracle EBS, SAP."
        : "Consulting, implementation and operations support for Oracle EBS and SAP.",
      links: [{ to: contactFor("erp"), label: vi ? "Tư vấn ERP" : "Talk about ERP" }],
      art: "/home/pillar-erp.webp",
      alt: vi
        ? "Minh họa các phân hệ ERP kết nối với nhau: kho, sản xuất, hóa đơn, dữ liệu và báo cáo"
        : "Illustration of connected ERP modules: warehouse, production, invoices, data and reports",
    },
    {
      title: vi ? "Tư vấn chuyển đổi số" : "Digital Transformation",
      body: vi
        ? "Lộ trình chuyển đổi số trên Microsoft Platform, đào tạo và chuyển giao."
        : "A transformation roadmap on the Microsoft Platform, with training and handover.",
      links: [{ to: "/product/digital-info", label: vi ? "Xem giải pháp" : "Explore the solution" }],
      art: "/home/pillar-digital.webp",
      alt: vi
        ? "Hai nhân viên văn phòng xem quy trình phê duyệt, báo cáo và luồng tự động hóa trên máy tính"
        : "Two office colleagues reviewing approval flows, reports and automations on a laptop",
    },
  ];

  return (
    <section aria-labelledby="why-title" className="bg-[#ffffff] pb-[clamp(4.5rem,10vh,7rem)] pt-[clamp(5rem,14vh,9rem)]">
      <div className="shell">
        <Tag>{vi ? "Vì sao chọn KMK" : "Why KMK"}</Tag>
        <div className="mt-5 grid items-end gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <h2 id="why-title" className={`${h2Cls} text-ink`}>
            {vi ? "Hơn 11 năm kinh nghiệm," : "More than 11 years of experience,"}
            <br />
            <span className="text-brand">
              {vi ? "một mục tiêu: vận hành đơn giản hơn." : "one goal: simpler operations."}
            </span>
          </h2>
          <p className="fade text-[1.0625rem] leading-relaxed text-ink/70 lg:pb-1.5">
            {t(about.heritage)}
          </p>
        </div>

        <div className="fade-group mt-14 grid overflow-hidden rounded-[6px] border border-ink/[0.12] bg-[#f5f6f8]/60 md:grid-cols-3">
          {cells.map((c, i) => (
            <article
              key={c.title}
              className={`group flex flex-col ${i ? "border-ink/[0.12] max-md:border-t md:border-l" : ""}`}
            >
              <div className="px-[clamp(1.25rem,2vw,1.5rem)] pt-[clamp(1.25rem,2vw,1.5rem)]">
                <div className="aspect-[4/3] overflow-hidden rounded-[0.5rem] border border-ink/[0.08] bg-white">
                  <img
                    src={c.art}
                    alt={c.alt}
                    width={1448}
                    height={1086}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-[clamp(1.25rem,2vw,1.5rem)] pt-7">
                <h3 className="font-display text-[1.625rem] font-normal leading-tight text-ink">
                  {c.title}
                </h3>
                <p className="mt-3 min-h-[3.2em] max-w-[22rem] flex-1 text-[0.9375rem] leading-relaxed text-ink/70">
                  {c.body}
                </p>
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                  {c.links.map((l) => (
                    <ArrowLink key={l.label} to={l.to} accent={"accent" in l && l.accent}>
                      {l.label}
                    </ArrowLink>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
