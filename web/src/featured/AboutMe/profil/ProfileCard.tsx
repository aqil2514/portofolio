import Image from "next/image";
import { Code2, Download, FileText, GraduationCap, LayoutGrid, Linkedin, MapPin, Github } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { getTranslations } from "next-intl/server";
import { Locale } from "@/@types/types";
import { fontCinzel } from "@/constant/fonts";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigations";
import { CONTACT_LINKS } from "@/featured/Home/sorotan/links";

interface Props {
  locale: Locale;
  codingSince: string;
  projectCount: number;
}

/**
 * Kartu kiri "Lembar Profil": foto, data singkat, tombol CV dan tautan sosial.
 * Di layar lebar menempel (sticky) saat isi kanan digulir.
 */
export async function ProfileCard({ locale, codingSince, projectCount }: Props) {
  const t = await getTranslations("AboutPage");

  const facts = [
    { icon: MapPin, text: t("location") },
    { icon: Code2, text: t("codingSince", { year: codingSince }) },
    { icon: LayoutGrid, text: t("projectCount", { count: projectCount }) },
    { icon: GraduationCap, text: t("educationShort") },
  ];

  const btn =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition";

  return (
    <aside className="overflow-hidden rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md lg:sticky lg:top-6">
      <div className="flex lg:block">
        <div className="relative w-32 shrink-0 sm:w-44 lg:h-[380px] lg:w-full">
          <Image
            src="/me.jpg"
            alt="Muhamad Aqil Maulana"
            fill
            priority
            sizes="(min-width: 1024px) 340px, 176px"
            className="object-cover object-[center_20%]"
          />
        </div>

        <div className="min-w-0 flex-1 p-3.5 sm:p-5 lg:px-[22px] lg:pt-5 lg:pb-[22px]">
          <h2 className={cn(fontCinzel.className, "text-[17px] leading-tight font-bold sm:text-[22px]")}>
            Muhamad Aqil Maulana
          </h2>
          <p className="mt-1 text-[13px] text-white/80 sm:text-sm">Full Stack Developer</p>

          <ul className="mt-2 sm:mt-4">
            {facts.map(({ icon: Icon, text }, i) => (
              <li
                key={text}
                className={cn(
                  "flex items-center gap-2.5 border-t border-white/[0.09] py-1.5 text-[12.5px] text-white/80 sm:py-2 sm:text-[13.5px]",
                  // Di HP kartu sempit, jumlah proyek disembunyikan supaya tetap tiga baris.
                  i === 2 && "hidden lg:flex"
                )}
              >
                <Icon className="size-3.5 shrink-0 text-white/70" />
                {text}
              </li>
            ))}
          </ul>

          <div className="mt-4 hidden flex-col gap-2 lg:flex">
            <CvButtons locale={locale} btn={btn} labels={{ see: t("whoAmIseeCV"), download: t("whoAmIDownloadCV") }} />
            <p className="text-[11.5px] text-white/50">{t("cvLanguageNote")}</p>
          </div>

          <div className="mt-3 hidden flex-col gap-2 text-[13.5px] text-white/85 lg:flex">
            <a href={CONTACT_LINKS.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <Github className="size-4" /> GitHub
            </a>
            <a href={CONTACT_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <Linkedin className="size-4" /> LinkedIn
            </a>
            <a href={CONTACT_LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <FaWhatsapp className="size-4" /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}

/** Tombol CV untuk HP, tampil di bawah kartu. */
export async function MobileCvButtons({ locale }: { locale: Locale }) {
  const t = await getTranslations("AboutPage");
  const btn =
    "inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3 py-3 text-[13.5px] font-medium transition";
  return (
    <div className="mt-3 flex gap-2 lg:hidden">
      <CvButtons locale={locale} btn={btn} labels={{ see: t("whoAmIseeCV"), download: t("whoAmIDownloadCV") }} />
    </div>
  );
}

function CvButtons({
  locale,
  btn,
  labels,
}: {
  locale: Locale;
  btn: string;
  labels: { see: string; download: string };
}) {
  return (
    <>
      <Link href="/pdf" target="_blank" className={`${btn} bg-white text-[#183852] hover:bg-white/90`}>
        <FileText className="size-4" /> {labels.see}
      </Link>
      <a
        href={`/api/cv?locale=${locale}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`${btn} border border-white/30 bg-white/[0.04] hover:bg-white/10`}
      >
        <Download className="size-4" /> {labels.download}
      </a>
    </>
  );
}
