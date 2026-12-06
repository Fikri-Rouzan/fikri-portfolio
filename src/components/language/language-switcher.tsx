"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { motion, AnimatePresence } from "motion/react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { Languages, Check } from "lucide-react";

const localeLabels: Record<Locale, string> = {
  en: "EN",
  id: "ID",
  ja: "JP",
};

function LanguageSwitcherContent() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations("common.language");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative group">
      <motion.button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={t("select")}
        aria-expanded={open}
        aria-controls="locale-options"
        whileHover={{
          x: -2,
          y: -3,
          transition: { duration: 0.15, ease: "easeOut" },
        }}
        whileTap={{ scale: 0.96 }}
        className="h-9 px-2 rounded-base border-2 border-border bg-background text-foreground shadow-shadow-sm hover:shadow-shadow hover:bg-main hover:text-white flex items-center justify-center gap-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        <Languages className="w-4 h-4" aria-hidden="true" />
        <span className="font-mono text-[11px] font-bold">
          {localeLabels[locale]}
        </span>
      </motion.button>

      {/* Tooltip */}
      {!open && (
        <span
          aria-hidden="true"
          className="hidden sm:block absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-neutral-900 text-white text-[11px] font-mono rounded border border-border opacity-0 pointer-events-none group-hover:opacity-100 group-has-focus-visible:opacity-100 transition-opacity z-10 shadow-shadow-sm whitespace-nowrap"
        >
          {t("select")}
        </span>
      )}

      {/* Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="locale-options"
            initial={{ opacity: 0, y: -5, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.98 }}
            transition={{ duration: 0.14 }}
            className="absolute top-full right-0 z-60 mt-2 min-w-25 overflow-hidden rounded-base border-2 border-border bg-secondary-background p-1 shadow-shadow"
          >
            <ul aria-label={t("select")} className="flex flex-col gap-0.5">
              {routing.locales.map((nextLocale) => {
                const active = nextLocale === locale;
                const localeName = t(
                  nextLocale === "en"
                    ? "english"
                    : nextLocale === "id"
                      ? "indonesian"
                      : "japanese",
                );

                return (
                  <li key={nextLocale}>
                    <button
                      type="button"
                      aria-label={localeName}
                      aria-pressed={active}
                      onClick={() => {
                        setOpen(false);
                        router.replace(
                          `${pathname}${window.location.search}${window.location.hash}`,
                          { locale: nextLocale },
                        );
                      }}
                      className={`flex min-h-9 w-full items-center justify-between gap-3 rounded-[3px] px-2.5 font-mono text-xs font-bold focus-visible:outline-none cursor-pointer ${
                        active
                          ? "bg-main text-white focus-visible:bg-main focus-visible:text-white"
                          : "text-foreground hover:bg-background focus-visible:bg-background"
                      }`}
                    >
                      <span>{localeLabels[nextLocale]}</span>
                      {active && (
                        <Check className="size-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function LanguageSwitcher() {
  return (
    <Suspense
      fallback={
        <span
          aria-hidden="true"
          className="h-9 w-14 rounded-base border-2 border-border bg-background shadow-shadow-sm"
        />
      }
    >
      <LanguageSwitcherContent />
    </Suspense>
  );
}
