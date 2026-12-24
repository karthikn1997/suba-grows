import { Link } from "react-router-dom";

const img = (n) => `${import.meta.env.BASE_URL}images/${n}.webp`;

/** Official Suba Grows logo, cut from the brand artwork. onDark adds the fine light rim used on forest green. */
export default function Logo({ onClick, onDark }) {
  const lit = onDark ? "logo-lit" : "";
  return (
    <Link to="/" onClick={onClick} className="flex shrink-0 items-center gap-2 lg:gap-[0.7rem]" aria-label="Suba Grows, home">
      <img src={img("logo-emblem")} width="157" height="216" alt="" fetchPriority="high" className={`h-11 w-auto max-[359px]:h-9 lg:h-[3.375rem] ${lit}`} />
      <span className="block">
        <img src={img("logo-wordmark")} width="640" height="64" alt="" fetchPriority="high" className={`h-auto w-[8.25rem] max-[359px]:w-[6.75rem] lg:w-40 ${lit}`} />
        {/* One line where there is room for it, two short lines under the wordmark elsewhere. */}
        <span className="mt-[0.35rem] hidden whitespace-nowrap text-[0.625rem] font-semibold leading-[1.3] opacity-90 min-[360px]:block md:max-[1179px]:text-[0.7rem] lg:text-[0.66rem] 2xl:text-[0.7rem]">
          <span className="block md:max-[1179px]:inline 2xl:inline">Agricultural Consultancy</span>
          <span className="hidden md:max-[1179px]:inline 2xl:inline"> | </span>
          <span className="block md:max-[1179px]:inline 2xl:inline">Farm Development | Training</span>
        </span>
      </span>
    </Link>
  );
}
