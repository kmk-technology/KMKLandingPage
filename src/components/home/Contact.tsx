import { company } from "../../content/site";
import ContactForm from "../../features/contact/ContactForm";
import { useLang } from "../../i18n/context";
import Icon, { type IconName } from "../ui/Icon";

/*
 * Contact: the ways to reach KMK (phone, e-mail, office, Facebook, Messenger) as one hairline
 * box of cells with an uppercase action each, the enquiry form on a grey band, then the office
 * with its address beside a photo. Motion comes
 * from the page (.fade / .fade-group, see components/site/motion).
 */
export default function Contact() {
  const { t, lang } = useLang();
  const vi = lang === "vi";

  const rows: {
    icon: IconName;
    label: string;
    value: string;
    note?: string;
    href: string;
    external?: boolean;
  }[] = [
    {
      icon: "phone",
      label: vi ? "Điện thoại" : "Phone",
      value: company.phoneDisplay,
      note: company.phoneContact,
      href: company.phoneHref,
    },
    {
      icon: "mail",
      label: "Email",
      value: company.email,
      href: `mailto:${company.email}`,
    },
    {
      icon: "pin",
      label: vi ? "Văn phòng" : "Office",
      value: t(company.address),
      note: vi ? "Xem trên Google Maps" : "View on Google Maps",
      href: company.mapHref,
      external: true,
    },
    {
      icon: "facebook",
      label: "Facebook",
      value: "KMK Technology",
      note: vi ? "Theo dõi tin tức từ KMK" : "Follow KMK's news",
      href: company.facebookHref,
      external: true,
    },
    {
      icon: "messenger",
      label: "Messenger",
      value: vi ? "Nhắn tin cho KMK" : "Message KMK",
      note: vi ? "Phản hồi trong giờ làm việc" : "Replies during office hours",
      href: company.messengerHref,
      external: true,
    },
  ];
  const opens: Record<string, string> = {
    pin: "Google Maps",
    facebook: "Facebook",
    messenger: "Messenger",
  };

  const action: Record<string, string> = {
    phone: vi ? "Gọi ngay" : "Call now",
    mail: vi ? "Gửi e-mail" : "Send an e-mail",
    pin: vi ? "Chỉ đường" : "Get directions",
    facebook: vi ? "Mở trang" : "Open page",
    messenger: vi ? "Nhắn tin" : "Send a message",
  };

  return (
    <>
      {/* ways to reach KMK, as one hairline box of cells */}
      <section aria-labelledby="contact-title" className="py-[clamp(3.5rem,9vh,5.5rem)]">
        <div className="shell">
          <h2 id="contact-title" className="sr-only">
            {vi ? "Thông tin liên hệ" : "Get in touch"}
          </h2>
          <address className="fade-group grid border-l border-t border-ink/[0.12] [&>*]:border-b [&>*]:border-r [&>*]:border-ink/[0.12] not-italic sm:grid-cols-2 lg:grid-cols-5">
            {rows.map((r) => (
              <a
                key={r.label}
                href={r.href}
                {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex min-h-[15rem] flex-col bg-[#f7f8fa] p-6 transition-colors duration-300 hover:bg-white"
              >
                <Icon name={r.icon} className="text-[1.25rem] text-brand" />
                <span className="mt-6 font-display text-[1.375rem] leading-tight text-ink">{r.label}</span>
                <span className="mt-2 break-words text-[0.9375rem] leading-relaxed text-ink/75">{r.value}</span>
                {r.note ? <span className="mt-1 text-[0.8125rem] text-ink/50">{r.note}</span> : null}
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.75rem] font-semibold uppercase text-ink">
                  {action[r.icon]}
                  <Icon
                    name={r.external ? "arrowUpRight" : "arrowRight"}
                    className="text-[0.8rem] text-brand transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </span>
                {r.external ? (
                  <span className="sr-only">{vi ? ` (mở ${opens[r.icon]})` : ` (opens ${opens[r.icon]})`}</span>
                ) : null}
              </a>
            ))}
          </address>
        </div>
      </section>

      {/* the enquiry form */}
      <section id="contact" aria-labelledby="form-title" className="bg-[#f5f6f8] py-[clamp(4rem,10vh,6.5rem)]">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <span className="fade inline-flex h-[1.375rem] items-center rounded-[4px] border border-ink/25 px-1.5 text-[0.6875rem] font-semibold uppercase leading-none text-ink">
              {vi ? "Tư vấn" : "Consultation"}
            </span>
            <h2 id="form-title" className="fade mt-5 font-display text-[clamp(2rem,1.35rem+2.2vw,3rem)] font-normal leading-[1.12] text-ink">
              {vi ? "Gửi yêu cầu tư vấn" : "Request a consultation"}
            </h2>
            <p className="fade mt-5 max-w-[26rem] text-[1rem] leading-relaxed text-ink/70">
              {vi
                ? "Chia sẻ nhu cầu của bạn, đội ngũ KMK sẽ phản hồi trong thời gian sớm nhất. Các mục có dấu * là bắt buộc."
                : "Tell us what you need and the KMK team will get back to you shortly. Fields marked * are required."}
            </p>
          </div>
          <div className="fade rounded-[6px] border border-ink/[0.1] bg-white p-6 sm:p-10">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* the office: words and address on the left, the lobby on the right */}
      <section aria-labelledby="office-title" className="py-[clamp(4rem,10vh,6.5rem)]">
        <div className="shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2
              id="office-title"
              className="reveal-h font-display text-[clamp(2rem,1.35rem+2.2vw,3.25rem)] font-normal leading-[1.12] text-ink"
            >
              {vi ? "Ghé thăm " : "Visit "}
              <span className="text-brand">{vi ? "văn phòng KMK" : "the KMK office"}</span>
            </h2>
            <p className="fade mt-5 max-w-[34rem] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-[1.6] text-ink/65">
              {vi
                ? "Hẹn lịch gặp trực tiếp để trao đổi về bài toán của doanh nghiệp bạn, đội ngũ KMK luôn sẵn sàng tiếp đón."
                : "Book a meeting in person to talk through your business challenge; the KMK team is always happy to welcome you."}
            </p>
            <address className="fade mt-7 text-[0.9375rem] not-italic leading-[1.7] text-ink">
              <span className="block font-semibold">{t(company.legalName)}</span>
              <span className="block text-ink/70">{t(company.address)}</span>
              <a href={company.phoneHref} className="block text-ink/70 transition-colors hover:text-brand">
                {company.phoneDisplay}
              </a>
            </address>
            <div className="fade mt-8 flex flex-wrap gap-3">
              <a
                href={company.mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[2.5rem] items-center gap-2 rounded-[4px] bg-brand px-3.5 text-[0.875rem] font-medium text-white transition-colors hover:bg-brand-deep"
              >
                {vi ? "Chỉ đường" : "Get directions"}
                <Icon name="arrowUpRight" />
                <span className="sr-only">{vi ? " (mở Google Maps)" : " (opens Google Maps)"}</span>
              </a>
            </div>
          </div>
          <div className="wipe aspect-[3/2] overflow-hidden rounded-[0.75rem] border border-ink/[0.08]">
            <img
              src="/home/kmk-office.webp"
              alt={vi ? "Nhân viên KMK Technology chào đón khách tại văn phòng" : "A KMK Technology team member welcoming a visitor to the office"}
              width={1536}
              height={1024}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
}
