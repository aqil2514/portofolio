import * as motion from "motion/react-client";
import { getTranslations } from "next-intl/server";
import { Locale, PageAboutTypes } from "@/@types/types";
import { LocaleLang } from "@/@types/General";
import { fontCinzel } from "@/constant/fonts";
import { cn } from "@/lib/utils";
import { getPortfolio } from "@/data/getPortfolio";
import { getProjectsData } from "@/data/getProjects";
import { MobileCvButtons, ProfileCard } from "@/featured/AboutMe/profil/ProfileCard";
import {
  CertificatesBlock,
  EducationBlock,
  ExperienceBlock,
  HomePointer,
  ProfileIntro,
  SkillsBlock,
} from "@/featured/AboutMe/profil/ProfileSections";
import { pickLocale } from "@/featured/AboutMe/profil/format";

interface Props {
  data: PageAboutTypes;
  locale: LocaleLang;
}

/**
 * About model "Lembar Profil": kartu profil di kiri (foto, data singkat, CV),
 * isi seperti CV yang dirapikan di kanan. Prinsip kerja dan MCP server ada di Beranda.
 */
export default async function AboutMeTemplate({ data, locale }: Props) {
  const loc = locale as Locale;
  const t = await getTranslations("AboutPage");
  const portfolio = getPortfolio();
  const codingSince =
    data.roadmapTimeline.map((r) => r.date).sort()[0]?.slice(0, 4) ?? "2023";

  return (
    <div className="relative overflow-x-clip text-white">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 mx-auto w-full max-w-[1200px] px-[18px] pb-20 sm:px-6 lg:px-10"
      >
        <header className="pt-[72px] pb-[22px] sm:pt-24 sm:pb-9">
          <p className="text-xs font-medium tracking-[0.16em] text-white/55 uppercase">
            {pickLocale(data.hero.title, loc)}
          </p>
          <h1
            className={cn(
              fontCinzel.className,
              "mt-2 text-[30px] leading-[1.1] font-bold sm:text-[40px] lg:text-[46px]"
            )}
          >
            {t("headline")}
          </h1>
        </header>

        <div className="lg:flex lg:items-start lg:gap-12">
          <div className="lg:w-[340px] lg:shrink-0">
            <ProfileCard
              locale={loc}
              codingSince={codingSince}
              projectCount={getProjectsData().length}
            />
            <MobileCvButtons locale={loc} />
          </div>

          <div className="mt-[26px] min-w-0 flex-1 lg:mt-0">
            <ProfileIntro data={data} locale={loc} />
            <ExperienceBlock items={portfolio.experience.items} locale={loc} />
            <EducationBlock items={portfolio.education.items} locale={loc} />
            <SkillsBlock skills={data.coreSkill} />
            <CertificatesBlock certificates={data.certificates} locale={loc} />
            <HomePointer />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
