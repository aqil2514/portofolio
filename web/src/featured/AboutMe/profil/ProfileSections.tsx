import Image from "next/image";
import { ArrowRight, Award, Briefcase, Code2, ExternalLink, GraduationCap } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Locale, PageAboutTypes } from "@/@types/types";
import { EducationItem, ExperienceItem } from "@/@types/PDF";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigations";
import { stripLeadingEmoji } from "@/featured/Home/sorotan/links";
import { pickLocale, shortMonthYear } from "./format";

const eyebrow = "text-xs font-medium uppercase tracking-[0.16em] text-white/55";
const rowBorder = "border-t border-white/10";

function BlockHead({ icon: Icon, label }: { icon: typeof Briefcase; label: string }) {
  return (
    <div className="mb-3.5 flex items-center gap-2">
      <Icon className="size-[15px] text-white/60" />
      <p className={eyebrow}>{label}</p>
    </div>
  );
}

/** Kutipan pembuka (hero) dan paragraf siapa saya. */
export function ProfileIntro({ data, locale }: { data: PageAboutTypes; locale: Locale }) {
  const lead = pickLocale(data.hero.description, locale);
  const paragraph = data.whoAmI.map((w) => pickLocale(w.content, locale)).filter(Boolean);

  return (
    <div>
      <p className="border-l-[3px] border-[#f4d58d] py-1 pl-3.5 text-[17px] leading-normal font-light text-white/92 sm:pl-5 sm:text-[21px]">
        {lead}
      </p>
      <p className="mt-[18px] max-w-[760px] text-[14.5px] leading-relaxed text-white/80 sm:text-[15.5px]">
        {/* Di HP cukup paragraf pertama. */}
        <span>{paragraph[0]}</span>
        {paragraph.slice(1).map((p) => (
          <span key={p} className="hidden sm:inline"> {p}</span>
        ))}
      </p>
    </div>
  );
}

export async function ExperienceBlock({ items, locale }: { items: ExperienceItem[]; locale: Locale }) {
  const t = await getTranslations("AboutPage");
  const now = locale === "en" ? "Present" : "Sekarang";
  const sorted = [...items].sort((a, b) => b.startDate.localeCompare(a.startDate));

  return (
    <section className="mt-9 sm:mt-[46px]">
      <BlockHead icon={Briefcase} label={t("experience")} />
      {sorted.map((e) => {
        const end = e.isCurrent || !e.endDate ? now : shortMonthYear(e.endDate, locale);
        const bullets = e.bullets.map((b) => pickLocale(b.text, locale).replace(/\s+/g, " ")).filter(Boolean);
        return (
          <div key={`${e.company}-${e.startDate}`} className={cn(rowBorder, "py-3.5 sm:flex sm:py-4")}>
            <p className="mb-1 text-[12.5px] text-white/60 sm:mb-0 sm:w-[168px] sm:shrink-0 sm:pt-0.5 sm:text-[13px]">
              {shortMonthYear(e.startDate, locale)} – {end}
            </p>
            <div className="min-w-0 flex-1">
              <h3 className="text-[15px] font-semibold sm:text-base">{pickLocale(e.jobTitle, locale)}</h3>
              <p className="mt-0.5 text-[13.5px] text-white/70">
                {e.company} · {pickLocale(e.location, locale)}
              </p>
              <ul className="mt-2 ml-4 list-disc space-y-1 text-[13px] text-white/78 marker:text-white/40 sm:text-[13.5px]">
                {bullets.slice(0, 2).map((b, i) => (
                  <li key={b} className={cn(i > 0 && "hidden sm:list-item")}>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </section>
  );
}

export async function EducationBlock({ items, locale }: { items: EducationItem[]; locale: Locale }) {
  const t = await getTranslations("AboutPage");
  return (
    <section className="mt-9 sm:mt-[46px]">
      <BlockHead icon={GraduationCap} label={t("education")} />
      {items.map((ed) => (
        <div key={ed.university} className={cn(rowBorder, "py-3.5 sm:flex sm:py-4")}>
          <p className="mb-1 text-[12.5px] text-white/60 sm:mb-0 sm:w-[168px] sm:shrink-0 sm:pt-0.5 sm:text-[13px]">
            {ed.startDate.slice(0, 4)} – {ed.endDate.slice(0, 4)}
          </p>
          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] font-semibold sm:text-base">
              {pickLocale(ed.degree, locale)} {pickLocale(ed.major, locale)}
            </h3>
            <p className="mt-0.5 text-[13.5px] text-white/70">
              {ed.university.trim()} · {t("gpa", { gpa: locale === "id" ? ed.gpa.replace(".", ",") : ed.gpa })}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}

export async function SkillsBlock({ skills }: { skills: PageAboutTypes["coreSkill"] }) {
  const t = await getTranslations("AboutPage");
  return (
    <section className="mt-9 sm:mt-[46px]">
      <BlockHead icon={Code2} label={t("skills")} />
      {skills.map((g) => {
        const name = stripLeadingEmoji(g.skillField);
        const advanced = g.skillLevel === "advanced";
        const level = (
          <span
            className={cn(
              "shrink-0 rounded-full border px-2.5 py-1 text-[11.5px] leading-none whitespace-nowrap",
              advanced ? "border-[#f4d58d]/45 text-[#f4d58d]" : "border-white/25 text-white/70"
            )}
          >
            {t(`levels.${g.skillLevel}`)}
          </span>
        );
        return (
          <div key={name} className={cn(rowBorder, "py-3 sm:flex sm:items-start")}>
            <div className="mb-2 flex items-center gap-2 sm:mb-0 sm:w-[190px] sm:shrink-0 sm:pt-1">
              <h3 className="text-sm font-semibold">{name}</h3>
              <span className="ml-auto sm:hidden">{level}</span>
            </div>
            <div className="flex flex-1 flex-wrap gap-1.5">
              {g.skillList.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/[0.18] bg-white/[0.06] px-2.5 py-1.5 text-xs leading-none text-white/88 sm:text-[12.5px]"
                >
                  {s.replace(/\.$/, "")}
                </span>
              ))}
            </div>
            <span className="ml-2.5 hidden sm:inline-flex">{level}</span>
          </div>
        );
      })}
    </section>
  );
}

export async function CertificatesBlock({
  certificates,
  locale,
}: {
  certificates: PageAboutTypes["certificates"];
  locale: Locale;
}) {
  const t = await getTranslations("AboutPage");
  const sorted = [...certificates].sort((a, b) => a.issuedAt.localeCompare(b.issuedAt));
  return (
    <section className="mt-9 sm:mt-[46px]">
      <BlockHead icon={Award} label={t("certificates")} />
      {sorted.map((c) => (
        <a
          key={c.label}
          href={c.link}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(rowBorder, "group flex items-center gap-3 py-2.5 sm:gap-3.5 sm:py-[11px]")}
        >
          <div className="relative h-[38px] w-[58px] shrink-0 overflow-hidden rounded-md border border-white/20 bg-white sm:h-[46px] sm:w-[74px]">
            <Image src={c.imageSrc} alt={c.imageAlt} fill sizes="74px" className="object-cover" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[13.5px] font-medium sm:text-[14.5px]">{c.label}</p>
            <p className="text-xs text-white/60 sm:text-[12.5px]">
              {c.issuer} · {shortMonthYear(c.issuedAt, locale)}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 text-[13px] text-white/80 group-hover:text-white">
            {t("view")} <ExternalLink className="size-3.5" />
          </span>
        </a>
      ))}
    </section>
  );
}

export async function HomePointer() {
  const t = await getTranslations("AboutPage");
  return (
    <Link
      href="/"
      className="mt-9 flex items-center gap-2 rounded-2xl border border-dashed border-white/[0.22] px-5 py-[18px] text-[13px] text-white/78 transition hover:bg-white/5 sm:mt-[46px] sm:text-sm"
    >
      <span>
        <b className="font-medium text-white">{t("homePointerTitle")}</b> {t("homePointer")}
      </span>
      <ArrowRight className="size-3.5 shrink-0" />
    </Link>
  );
}
