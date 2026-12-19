import * as motion from "motion/react-client";
import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Locale } from "@/@types/types";
import { fontCinzel } from "@/constant/fonts";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigations";
import { getAboutPage } from "@/data/getAboutPage";
import { getInternationalizationValue } from "@/utils/getInternationalizationValue";
import { DAILY_TECH } from "./links";

export async function HomeHero() {
  const [t, locale] = await Promise.all([getTranslations("HomePage"), getLocale()]);
  const summary = getInternationalizationValue(
    getAboutPage().whoAmI[0].content,
    locale as Locale
  );

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative z-10 mx-auto max-w-4xl px-4 pt-24 pb-14 text-center text-white sm:pt-28 sm:pb-16"
    >
      <p className="text-base text-white/80 sm:text-lg">{t("greetings")}</p>
      <h1
        className={cn(
          fontCinzel.className,
          "mt-1.5 text-[34px] font-bold leading-[1.08] sm:text-5xl lg:text-7xl"
        )}
      >
        Muhamad Aqil Maulana
      </h1>
      <p className="mt-3 text-base font-medium sm:text-xl">{t("role")}</p>
      <p className="mx-auto mt-3 max-w-2xl text-[15px] font-light leading-relaxed text-white/85 sm:text-[17px]">
        {summary}
      </p>

      <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
        <Link
          href="/projects"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-[15px] font-medium text-[#183852] transition hover:bg-white/90"
        >
          {t("viewProjects")} <ArrowRight className="size-4" />
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center rounded-xl border border-white/30 bg-white/5 px-5 py-3.5 text-[15px] font-medium transition hover:bg-white/10"
        >
          {t("contactMe")}
        </Link>
      </div>

      <p className="mt-7 hidden flex-wrap items-center justify-center gap-x-3.5 gap-y-1 text-sm text-white/60 sm:flex">
        {t("dailyTech")}
        {DAILY_TECH.map((tech) => (
          <span key={tech} className="text-white/90">
            {tech}
          </span>
        ))}
      </p>
    </motion.section>
  );
}
