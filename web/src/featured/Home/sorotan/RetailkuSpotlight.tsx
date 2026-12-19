import Image from "next/image";
import { ArrowRight, CircleCheck, ExternalLink } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { Locale } from "@/@types/types";
import { fontCinzel } from "@/constant/fonts";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigations";
import { getProjectBySlug } from "@/data/getProjects";
import { getInternationalizationValue } from "@/utils/getInternationalizationValue";
import { StatusBadge } from "@/featured/Projects/catalog/StatusBadge";
import {
  SPOTLIGHT_FEATURE_INDEXES,
  SPOTLIGHT_SHOTS,
  SPOTLIGHT_SLUG,
  shortFeature,
} from "./links";

export async function RetailkuSpotlight() {
  const [t, tDetail, locale] = await Promise.all([
    getTranslations("HomePage"),
    getTranslations("ProjectDetail"),
    getLocale() as Promise<Locale>,
  ]);
  const project = getProjectBySlug(SPOTLIGHT_SLUG);
  if (!project) return null;

  const shots = project.screenshots ?? [];
  const desktop = shots.find((s) => s.src === SPOTLIGHT_SHOTS.desktop);
  const phone = shots.find((s) => s.src === SPOTLIGHT_SHOTS.phone);
  const features = SPOTLIGHT_FEATURE_INDEXES.map((i) => project.features?.[i]?.[locale])
    .filter((f): f is string => Boolean(f))
    .map(shortFeature);
  const tech = project.techStack.slice(0, 3);
  const restTech = project.techStack.length - tech.length;

  return (
    <section className="relative z-10">
      <p className="mb-3.5 text-xs font-medium uppercase tracking-[0.16em] text-white/55">
        {t("mainProject")}
      </p>

      <div className="flex flex-col-reverse overflow-hidden rounded-3xl border border-white/20 bg-white/[0.06] text-white backdrop-blur-md lg:flex-row">
        <div className="p-5 sm:p-8 lg:w-[440px] lg:shrink-0 lg:p-10">
          <StatusBadge status={project.status} />
          <h2
            className={cn(
              fontCinzel.className,
              "mt-3 text-[28px] font-bold leading-tight sm:text-4xl lg:text-[44px]"
            )}
          >
            {project.title}
          </h2>
          <p className="mt-2.5 line-clamp-4 text-sm font-light leading-relaxed text-white/80 sm:text-[15.5px]">
            {getInternationalizationValue(project.shortDesc, locale)}
          </p>

          {features.length > 0 && (
            <ul className="mt-4">
              {features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2 border-t border-white/10 py-2 text-[13.5px] text-white/90 sm:text-sm"
                >
                  <CircleCheck className="mt-0.5 size-4 shrink-0 text-green-300" />
                  {f}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-4 hidden flex-wrap gap-1.5 sm:flex">
            {tech.map((tc) => (
              <span
                key={tc}
                className="rounded-md border border-white/20 bg-white/5 px-2 py-1 text-xs leading-none text-white/85"
              >
                {tc}
              </span>
            ))}
            {restTech > 0 && (
              <span className="rounded-md border border-white/20 bg-white/5 px-2 py-1 text-xs leading-none text-white/70">
                +{restTech}
              </span>
            )}
          </div>

          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-medium text-[#183852] transition hover:bg-white/90"
            >
              {t("viewDetail")} <ArrowRight className="size-4" />
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/5 px-4 py-3 text-sm font-medium transition hover:bg-white/10"
              >
                <ExternalLink className="size-4" /> {tDetail("visit")}
              </a>
            )}
          </div>
        </div>

        {/* Visual: kasir desktop, dengan kasir HP menumpang di kiri bawah. */}
        <Link
          href={`/projects/${project.slug}`}
          aria-label={project.title}
          className="relative block h-56 overflow-hidden bg-black/20 pt-4 pl-4 sm:h-80 sm:pt-8 sm:pl-8 lg:h-auto lg:min-h-[460px] lg:flex-1 lg:pt-10 lg:pl-9"
        >
          <p className="absolute top-3 right-5 hidden text-xs text-white/55 lg:block">
            {t("spotlightCaption")}
          </p>
          <div className="relative aspect-[1440/862] w-[150%] overflow-hidden rounded-tl-xl border border-white/20 sm:w-[120%] lg:w-[760px]">
            <Image
              src={desktop?.src ?? project.image.imageSrc}
              alt={desktop?.alt ?? project.image.imageAlt ?? project.title}
              fill
              priority
              sizes="(max-width: 1024px) 120vw, 760px"
              className="object-cover object-left-top"
            />
          </div>
          {phone && (
            <div className="absolute bottom-3 left-3 aspect-[1381/877] w-40 overflow-hidden rounded-lg border border-white/30 shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:bottom-6 sm:left-5 sm:w-64 lg:w-[300px]">
              <Image
                src={phone.src}
                alt={phone.alt ?? project.title}
                fill
                sizes="(max-width: 640px) 160px, 300px"
                className="object-cover"
              />
            </div>
          )}
        </Link>
      </div>
    </section>
  );
}
