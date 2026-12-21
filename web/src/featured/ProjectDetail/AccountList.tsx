import { FaFacebook, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import { IconType } from "react-icons/lib";
import { AccountPlatform, ProjectAccountGroup } from "@/@types/Projects";

const PLATFORMS: Record<AccountPlatform, { name: string; icon: IconType }> = {
  youtube: { name: "YouTube", icon: FaYoutube },
  tiktok: { name: "TikTok", icon: FaTiktok },
  instagram: { name: "Instagram", icon: FaInstagram },
  facebook: { name: "Facebook", icon: FaFacebook },
};

/** Akun konten per niche. Pemanggil hanya merender ini kalau ada grup yang punya tautan. */
export function AccountList({ groups }: { groups: ProjectAccountGroup[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {groups.map((g) => (
        <div
          key={g.name}
          className="rounded-2xl border border-white/15 bg-white/[0.05] p-4"
        >
          <h3 className="text-[15px] font-semibold">{g.name}</h3>
          <ul className="mt-3 space-y-1.5">
            {g.links.map((l) => {
              const p = PLATFORMS[l.platform];
              const Icon = p.icon;
              return (
                <li key={l.url}>
                  <a
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${p.name}: ${l.label}`}
                    className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-white/85 transition hover:bg-white/10 hover:text-white"
                  >
                    <Icon className="size-4 shrink-0" aria-hidden />
                    <span className="w-20 shrink-0 text-white/60">{p.name}</span>
                    <span className="truncate">{l.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
