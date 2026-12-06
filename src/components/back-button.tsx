"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { playRetroBlip } from "@/lib/sound";
import { ArrowLeft } from "lucide-react";

export function BackButton() {
  const router = useRouter();
  const t = useTranslations("preview");

  const handleBack = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    playRetroBlip();

    setTimeout(() => {
      if (window.history.length > 1) {
        router.back();
      } else {
        router.push("/");
      }
    }, 50);
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label={t("goBack")}
      title={t("goBack")}
      className="size-8 sm:size-9 rounded-base border-2 border-border bg-background text-foreground hover:bg-main hover:text-white shadow-shadow-sm transition-colors flex items-center justify-center shrink-0 cursor-pointer"
    >
      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}
