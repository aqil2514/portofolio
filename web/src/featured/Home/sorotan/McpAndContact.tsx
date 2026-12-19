"use client";

import { useState } from "react";
import { Copy, Linkedin, Mail, Server } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useTranslations } from "next-intl";
import { SITE_URL } from "@/constant/seo";
import { Link } from "@/i18n/navigations";
import { CONTACT_LINKS } from "./links";

const MCP_URL = `${SITE_URL}/api/mcp`;
const MCP_CONFIG = `{
  "mcpServers": {
    "aqil-portfolio": {
      "url": "${MCP_URL}"
    }
  }
}`;

export function McpAndContact() {
  const t = useTranslations("HomePage");
  const tMcp = useTranslations("AboutPage.mcpServer");
  const [copied, setCopied] = useState(false);

  async function copyConfig() {
    try {
      await navigator.clipboard.writeText(MCP_CONFIG);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API tidak tersedia; tidak ada cadangan.
    }
  }

  const eyebrow = "text-xs font-medium uppercase tracking-[0.16em] text-white/55";
  const btn =
    "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition";

  return (
    <section className="relative z-10 grid gap-3 pt-14 sm:pt-[72px] lg:grid-cols-2 lg:gap-5">
      <div className="rounded-2xl border border-white/15 bg-black/[0.12] p-5 backdrop-blur-md sm:p-7">
        <p className={`${eyebrow} flex items-center gap-2`}>
          <Server className="size-3.5" /> {t("mcpEyebrow")}
        </p>
        <h2 className="mt-2 text-lg font-semibold sm:text-[19px]">{t("mcpTitle")}</h2>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/72 sm:text-sm">
          {t("mcpDesc")}
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <code className="min-w-0 flex-1 rounded-lg bg-black/25 px-3 py-2.5 text-xs break-all text-white/90">
            {MCP_URL}
          </code>
          <button
            type="button"
            onClick={copyConfig}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-white/25 px-3 py-2 text-[12.5px] text-white/85 transition hover:bg-white/10"
          >
            <Copy className="size-3.5" />
            {copied ? tMcp("copied") : t("copyConfig")}
          </button>
        </div>
        <p className="mt-2 text-xs text-white/50">{tMcp("note")}</p>
      </div>

      <div className="rounded-2xl border border-white/15 bg-white/[0.07] p-5 backdrop-blur-md sm:p-7">
        <p className={eyebrow}>{t("contactEyebrow")}</p>
        <h2 className="mt-2 text-lg font-semibold sm:text-[19px]">{t("wantToWorkTogether")}</h2>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/72 sm:text-sm">
          {t("contactDesc")}
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <a
            href={CONTACT_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn} bg-white text-[#183852] hover:bg-white/90`}
          >
            <FaWhatsapp className="size-4" /> WhatsApp
          </a>
          <a
            href={CONTACT_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn} border border-white/30 bg-white/5 hover:bg-white/10`}
          >
            <Linkedin className="size-4" /> LinkedIn
          </a>
          <Link href="/contact" className={`${btn} border border-white/30 bg-white/5 hover:bg-white/10`}>
            <Mail className="size-4" /> {t("sendMessage")}
          </Link>
        </div>
      </div>
    </section>
  );
}
