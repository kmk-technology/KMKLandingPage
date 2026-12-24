import { useState } from "react";
import { Link } from "react-router-dom";
import { company } from "../../content/site";
import { useLang } from "../../i18n/context";
import Icon from "../ui/Icon";
import LogoMarquee from "./LogoMarquee";
import { ArrowLink, btn, h2Cls, Tag } from "./ui";

/*
 * How KMK works, on white: heading, a short paragraph, a solid and an outlined button, a
 * line for those who prefer to call, and the e-mail in a small copyable box. On the right three
 * line drawings step down from left to right - a page of requirements, the running software (a
 * cube) and a globe for support anywhere - each with an uppercase caption, joined by a dotted
 * path that flows onward; their lines draw themselves in. Under it all, every client logo in colour, running sideways.
 */
export default function Build() {
  const { lang } = useLang();
  const vi = lang === "vi";
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText(company.email).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    });
  };

  const stroke = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinejoin: "round" as const,
    strokeLinecap: "round" as const,
    pathLength: 1,
    className: "draw",
  };


  return (
    <section aria-labelledby="build-title" className="bg-white text-ink">
      <div className="shell grid items-center gap-14 py-[clamp(4.5rem,12vh,8rem)] lg:grid-cols-2">
        <div>
          <Tag>{vi ? "Cách chúng tôi làm" : "How we work"}</Tag>
          <h2 id="build-title" className={`${h2Cls} mt-5 max-w-[17ch]`}>
            {vi ? "Từ yêu cầu đến phần mềm chạy thật." : "From requirements to running software."}
          </h2>
          <p className="fade mt-6 max-w-[33rem] text-[1rem] leading-relaxed text-ink/75">
            {vi
              ? "Tư vấn lộ trình, xây dựng phần mềm theo yêu cầu và hỗ trợ vận hành ở cùng một nơi, kèm đào tạo và chuyển giao công nghệ."
              : "Roadmap consulting, software built to your requirements and operations support in one place, with training and technology transfer."}
          </p>
          <div className="fade mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className={btn("solid")}>
              <Icon name="mail" className="text-[1rem]" />
              {vi ? "Gửi yêu cầu tư vấn" : "Request a consultation"}
            </Link>
            <Link to="/about" className={btn("line")}>
              {vi ? "Về KMK Technology" : "About KMK Technology"}
            </Link>
          </div>
          <p className="fade mt-4 text-[0.875rem] text-ink/60">
            {vi ? "Muốn gọi điện? " : "Prefer to call? "}
            <a href={company.phoneHref} className="underline underline-offset-2 hover:text-brand">
              {company.phoneDisplay}
            </a>
          </p>
          <div className="fade mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <button
              type="button"
              onClick={copy}
              className="inline-flex h-10 items-center gap-3 rounded-[4px] border border-ink/15 bg-[#f5f6f8] px-3 text-[0.8125rem] font-medium transition-colors hover:border-ink/40"
              aria-label={vi ? `Sao chép e-mail ${company.email}` : `Copy e-mail ${company.email}`}
            >
              <span className="text-ink/50">@</span>
              {company.email}
              <span className="text-ink/60">
                {copied ? <Icon name="check" /> : (
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
                    <rect x="8" y="8" width="12" height="12" rx="2" />
                    <path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" />
                  </svg>
                )}
              </span>
            </button>
            <span aria-live="polite" className="sr-only">{copied ? (vi ? "Đã sao chép" : "Copied") : ""}</span>
            <ArrowLink to="/technology">
              {vi ? "Công nghệ chúng tôi dùng" : "Our technology"}
            </ArrowLink>
          </div>
        </div>

        <div aria-hidden="true" className="build-art relative mx-auto aspect-[480/420] w-full max-w-[34rem] text-brand">
          {/* one drawing, so the connecting lines always meet the pictures */}
          <svg viewBox="0 0 480 420" className="absolute inset-0 h-full w-full overflow-visible">
            {/* the path between the steps: dotted, flowing onward, a dot where it meets each picture */}
            <g fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeDasharray="0.1 7" opacity={0.55} className="build-flow">
              <path d="M72 140 C 72 186, 118 196, 176 194" />
              <path d="M300 246 C 352 248, 392 262, 392 296" />
            </g>
            <g fill="currentColor">
              <circle cx="72" cy="140" r="3" />
              <circle cx="176" cy="194" r="3" />
              <circle cx="300" cy="246" r="3" />
              <circle cx="392" cy="296" r="3" />
            </g>

            {/* requirements: a page with a folded corner, a second page behind it */}
            <path d="M48 32H96l16 16v68h-8" {...stroke} opacity={0.4} />
            <path d="M48 32v8" {...stroke} opacity={0.4} />
            <path d="M40 40h48l16 16v68H40z" fill="#fff" />
            <path d="M40 40h48l16 16v68H40z" fill="rgb(35 121 229 / 0.05)" />
            <path {...stroke} d="M40 40h48l16 16v68H40z" />
            <path {...stroke} d="M88 40v16h16" />
            <path {...stroke} d="M52 74h40M52 86h40M52 98h28M52 110h34" />

            {/* running software: a cube, slats on one face, layers on the other */}
            <path d="M240 160 292 186 240 212 188 186z" fill="rgb(35 121 229 / 0.07)" />
            <path d="M292 186v60l-52 26v-60z" fill="rgb(35 121 229 / 0.13)" />
            <path d="M188 186v60l52 26v-60z" fill="rgb(35 121 229 / 0.03)" />
            <path {...stroke} d="M240 160 292 186 240 212 188 186z" />
            <path {...stroke} d="M188 186v60l52 26 52-26v-60" />
            <path {...stroke} d="M240 212v60" />
            {[201, 214, 227].map((x) => (
              <path key={x} {...stroke} strokeWidth={1.2} d={`M${x} ${186 + (x - 188) / 2 + 6}V${246 + (x - 188) / 2 - 6}`} />
            ))}
            {[226, 238, 250, 262].map((y) => (
              <path key={y} {...stroke} strokeWidth={1.2} d={`M248 ${y}l36 -18`} />
            ))}

            {/* support anywhere: a globe */}
            <circle cx="392" cy="340" r="36" fill="rgb(35 121 229 / 0.06)" />
            <circle {...stroke} cx="392" cy="340" r="36" />
            <ellipse {...stroke} cx="392" cy="340" rx="15" ry="36" />
            <path {...stroke} d="M356 340h72M360.8 322h62.4M360.8 358h62.4" />
          </svg>

          <span className="absolute left-[26%] top-[9.5%] text-[0.75rem] font-semibold uppercase text-ink/60">
            {vi ? "Yêu cầu" : "Requirements"}
          </span>
          <span className="absolute left-[64%] top-[38%] text-[0.75rem] font-semibold uppercase text-ink/60">
            {vi ? "Phần mềm vận hành" : "Running software"}
          </span>
          <span className="absolute right-[29%] top-[78.5%] text-right text-[0.75rem] font-semibold uppercase text-ink/60">
            {vi ? "Hỗ trợ mọi nơi" : "Support anywhere"}
          </span>
        </div>
      </div>
      <LogoMarquee />
    </section>
  );
}
