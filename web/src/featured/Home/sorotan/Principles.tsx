import { getLocale, getTranslations } from "next-intl/server";
import { Locale } from "@/@types/types";
import { fontCinzel } from "@/constant/fonts";
import { cn } from "@/lib/utils";
import { getAboutPage } from "@/data/getAboutPage";
import { getInternationalizationValue } from "@/utils/getInternationalizationValue";
import { stripLeadingEmoji } from "./links";

export async function Principles() {
  const [t, locale] = await Promise.all([getTranslations("HomePage"), getLocale()]);
  const items = getAboutPage().productPhilosophy.map((p) => ({
    title: stripLeadingEmoji(getInternationalizationValue(p.title, locale as Locale)),
    desc: getInternationalizationValue(p.description, locale as Locale),
  }));
  if (!items.length) return null;

  return (
    <section className="relative z-10 pt-14 sm:pt-[72px]">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/55">
        {t("principlesEyebrow")}
      </p>
      <h2
        className={cn(
          fontCinzel.className,
          "mt-1.5 mb-5 text-2xl font-bold leading-tight sm:text-[32px]"
        )}
      >
        {t("principlesTitle")}
      </h2>

      <ol className="grid gap-2 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5">
        {items.map((p, i) => (
          <li
            key={p.title}
            className="rounded-r-xl border-l-2 border-[#f4d58d]/60 bg-white/[0.04] px-4 py-3 backdrop-blur-md sm:rounded-r-none sm:rounded-b-xl sm:border-t-2 sm:border-l-0 sm:px-[18px] sm:py-5"
          >
            <span className={cn(fontCinzel.className, "hidden text-[13px] text-[#f4d58d] sm:block")}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <p className="text-sm font-semibold sm:text-[15px]">{p.title}</p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-white/70 sm:mt-1.5 sm:text-[13.5px]">
              {p.desc}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
