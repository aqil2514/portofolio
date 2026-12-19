"use client";

import { useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export interface GalleryItem {
  src: string;
  alt: string;
  caption?: string;
}

/** Galeri screenshot: geser ke samping di HP, grid di layar lebar, ketuk untuk memperbesar. */
export function ScreenshotGallery({ items }: { items: GalleryItem[] }) {
  const t = useTranslations("ProjectDetail");
  const [index, setIndex] = useState<number | null>(null);
  const current = index !== null ? items[index] : null;
  const go = (d: number) =>
    setIndex((i) => (i === null ? i : (i + d + items.length) % items.length));

  return (
    <>
      <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0">
        {items.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            className="w-[82%] shrink-0 snap-start text-left sm:w-auto"
          >
            <span className="relative block aspect-[16/10] overflow-hidden rounded-xl border border-white/15 bg-white/5">
              <Image
                src={s.src}
                alt={s.alt}
                fill
                sizes="(max-width: 640px) 82vw, 400px"
                className="object-cover object-top transition hover:scale-[1.02]"
              />
            </span>
            {s.caption && (
              <span className="mt-1.5 block text-[13px] text-white/70">{s.caption}</span>
            )}
          </button>
        ))}
      </div>

      <Dialog.Root open={index !== null} onOpenChange={(o) => !o && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[300] bg-black/85" />
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
            }}
            className="fixed inset-0 z-[301] flex flex-col items-center justify-center p-4"
          >
            <Dialog.Title className="sr-only">{current?.alt}</Dialog.Title>
            {current && (
              <>
                <div className="relative h-[75dvh] w-full max-w-6xl">
                  <Image
                    src={current.src}
                    alt={current.alt}
                    fill
                    sizes="100vw"
                    className="object-contain"
                  />
                </div>
                {current.caption && (
                  <p className="mt-3 text-center text-sm text-white/80">{current.caption}</p>
                )}
              </>
            )}
            <Dialog.Close
              aria-label={t("close")}
              className="absolute top-4 right-4 rounded-full bg-white/15 p-2.5 text-white"
            >
              <X className="size-5" />
            </Dialog.Close>
            {items.length > 1 && (
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t("prev")}
                  className="rounded-full bg-white/15 p-3 text-white"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <span className="self-center text-sm text-white/70">
                  {(index ?? 0) + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t("next")}
                  className="rounded-full bg-white/15 p-3 text-white"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
