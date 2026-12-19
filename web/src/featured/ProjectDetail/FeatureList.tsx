"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { CheckCircle2, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const INITIAL = 8;

export function FeatureList({ items }: { items: { key: string; text: string }[] }) {
  const t = useTranslations("ProjectDetail");
  const [all, setAll] = useState(false);
  const shown = all ? items : items.slice(0, INITIAL);

  return (
    <>
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {shown.map((f) => (
          <li
            key={f.key}
            className="relative rounded-xl border border-white/10 bg-white/[0.05] py-3 pr-3.5 pl-10 text-sm leading-relaxed text-white/90"
          >
            <CheckCircle2 className="absolute top-3.5 left-3.5 size-4 text-amber-200" />
            {f.text}
          </li>
        ))}
      </ul>

      {items.length > INITIAL && (
        <button
          type="button"
          onClick={() => setAll((v) => !v)}
          className="mt-3 flex w-full items-center justify-center gap-1 rounded-xl border border-white/20 py-3 text-sm font-medium text-white hover:bg-white/10 sm:w-auto sm:border-0 sm:px-0 sm:py-1 sm:hover:bg-transparent"
        >
          {all
            ? t("lessFeatures")
            : t("moreFeatures", { count: items.length - INITIAL })}
          <ChevronDown className={cn("size-4 transition", all && "rotate-180")} />
        </button>
      )}
    </>
  );
}
