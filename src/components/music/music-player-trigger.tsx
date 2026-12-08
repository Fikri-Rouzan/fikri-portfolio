"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import { FaMusic } from "react-icons/fa6";

interface MusicPlayerTriggerProps {
  expanded: boolean;
  isPlaying: boolean;
  onClick: () => void;
}

export function MusicPlayerTrigger({
  expanded,
  isPlaying,
  onClick,
}: MusicPlayerTriggerProps) {
  const t = useTranslations("common.music");

  return (
    <div className="relative group">
      <motion.button
        type="button"
        onClick={onClick}
        aria-label={t("togglePlayer")}
        aria-expanded={expanded}
        aria-controls="music-player-panel"
        whileHover={{
          x: -2,
          y: -3,
          transition: { duration: 0.15, ease: "easeOut" },
        }}
        whileTap={{ scale: 0.96 }}
        className={`size-10 sm:size-11 rounded-base border-2 border-border flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
          expanded
            ? "bg-main text-white shadow-shadow"
            : "bg-secondary-background text-main shadow-shadow-sm hover:bg-main hover:text-white hover:shadow-shadow"
        }`}
      >
        {isPlaying ? (
          <span
            className="music-equalizer"
            data-playing="true"
            aria-hidden="true"
          >
            <span className="music-equalizer-bar" />
            <span className="music-equalizer-bar" />
            <span className="music-equalizer-bar" />
            <span className="music-equalizer-bar" />
          </span>
        ) : (
          <FaMusic className="size-4 sm:size-5" aria-hidden="true" />
        )}
      </motion.button>

      {/* Tooltip */}
      <span
        aria-hidden="true"
        className="hidden sm:block absolute top-full right-0 mt-2 px-2 py-0.5 bg-neutral-900 text-white text-[11px] font-mono rounded border border-border opacity-0 pointer-events-none group-hover:opacity-100 group-has-focus-visible:opacity-100 transition-opacity z-10 shadow-shadow-sm whitespace-nowrap"
      >
        {t("togglePlayer")}
      </span>
    </div>
  );
}
