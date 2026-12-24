import { Link } from "react-router-dom";
import { useLang } from "../../i18n/context";
import { btn } from "./ui";

/** Closing call to action on white: the slogan large on the left, a line and two buttons on the right. */
export default function Closing() {
  const { lang } = useLang();
  const vi = lang === "vi";
  return (
    <section aria-labelledby="closing-title" className="bg-white py-[clamp(4.5rem,13vh,8.5rem)]">
      <div className="shell grid items-center gap-8 lg:grid-cols-2">
        <h2
          id="closing-title"
          className="fade font-display text-[clamp(2.6rem,1.6rem+3.4vw,4.5rem)] font-normal leading-[1.02] text-ink"
        >
          {vi ? "Đơn giản hóa doanh nghiệp của bạn" : "Simplify your business"}
        </h2>
        <div className="fade">
          <p className="max-w-[30rem] text-[1rem] leading-relaxed text-ink/75">
            {vi
              ? "Từ phòng khám đến doanh nghiệp, KMK xây dựng phần mềm hợp lý hóa quy trình để bạn tập trung vào hoạt động cốt lõi."
              : "From clinics to enterprises, KMK builds software that streamlines processes, so you can focus on your core work."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/contact" className={btn("solid")}>
              {vi ? "Bắt đầu ngay" : "Get started"}
            </Link>
            <Link to="/about" className={btn("line")}>
              {vi ? "Tìm hiểu thêm" : "Learn more"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
