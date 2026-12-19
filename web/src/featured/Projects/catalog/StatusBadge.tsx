import { ProjectStatus } from "@/@types/Projects";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

const STYLE: Record<ProjectStatus, { badge: string; dot: string }> = {
  live: {
    badge: "bg-green-500/15 text-green-200 border-green-400/35",
    dot: "bg-green-400",
  },
  "on-progress": {
    badge: "bg-amber-500/15 text-amber-200 border-amber-400/35",
    dot: "bg-amber-400",
  },
  archived: {
    badge: "bg-white/8 text-white/70 border-white/20",
    dot: "bg-white/50",
  },
};

export const STATUS_LABEL_KEY = {
  live: "statusLive",
  "on-progress": "statusProgress",
  archived: "statusArchived",
} as const satisfies Record<ProjectStatus, string>;

export function StatusBadge({
  status,
  className,
}: {
  status: ProjectStatus;
  className?: string;
}) {
  const t = useTranslations("ProjectsCatalog");
  const s = STYLE[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-xs font-medium leading-none",
        s.badge,
        className
      )}
    >
      <span className={cn("size-1.5 rounded-full", s.dot)} />
      {t(STATUS_LABEL_KEY[status])}
    </span>
  );
}
