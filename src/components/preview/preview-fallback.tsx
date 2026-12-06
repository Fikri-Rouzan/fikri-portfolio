"use client";

import { useTranslations } from "next-intl";
import { BackButton } from "@/components/back-button";

export function PreviewFallback() {
  const t = useTranslations("preview");

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-background">
      {/* Header bar */}
      <header className="px-3 py-2.5 sm:px-6 sm:py-3 border-b-2 border-border bg-secondary-background flex items-center justify-between gap-3 sm:gap-4 shrink-0">
        <div className="flex min-w-0 items-center gap-3 overflow-hidden">
          <BackButton />
          <span className="font-mono text-xs sm:text-sm font-bold text-foreground/60 truncate">
            {t("loadingDocument")}
          </span>
        </div>
      </header>

      {/* PDF viewer */}
      <div className="flex-1 w-full h-full bg-secondary-background/30 flex items-center justify-center">
        <span className="font-mono text-xs sm:text-sm text-foreground/70">
          {t("preparing")}
        </span>
      </div>
    </div>
  );
}
