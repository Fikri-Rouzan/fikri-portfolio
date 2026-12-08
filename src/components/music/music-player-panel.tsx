"use client";

import { useTranslations } from "next-intl";
import { motion } from "motion/react";
import type { MusicTrack } from "@/data/music";
import {
  Pause,
  Play,
  Repeat,
  Repeat1,
  SkipBack,
  SkipForward,
  Shuffle,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

interface MusicPlayerPanelProps {
  track: MusicTrack;
  isPlaying: boolean;
  isShuffle: boolean;
  repeatMode: "off" | "playlist" | "track";
  currentTime: number;
  duration: number;
  volume: number;
  onTogglePlay: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onToggleShuffle: () => void;
  onToggleRepeat: () => void;
  onClose: () => void;
}

const CONTROL_BUTTON_CLASS =
  "size-7 sm:size-8 rounded-base flex items-center justify-center text-foreground hover:bg-background cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2";
const MODE_BUTTON_CLASS =
  "size-7 sm:size-8 rounded-base border-2 border-border shadow-shadow-sm flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2";

function formatTime(time: number) {
  if (!Number.isFinite(time)) return "0:00";

  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");

  return `${minutes}:${seconds}`;
}

function rangeBackground(value: number, max: number) {
  const progress = max > 0 ? Math.min((value / max) * 100, 100) : 0;

  return `linear-gradient(90deg, var(--main) ${progress}%, var(--background) ${progress}%)`;
}

export function MusicPlayerPanel({
  track,
  isPlaying,
  isShuffle,
  repeatMode,
  currentTime,
  duration,
  volume,
  onTogglePlay,
  onPrevious,
  onNext,
  onSeek,
  onVolumeChange,
  onToggleShuffle,
  onToggleRepeat,
  onClose,
}: MusicPlayerPanelProps) {
  const t = useTranslations("common.music");
  const hasDuration = Number.isFinite(duration) && duration > 0;
  const progressMax = hasDuration ? duration : 1;
  const progressTime = hasDuration ? Math.min(currentTime, duration) : 0;
  const volumePercent = Math.round(volume * 100);
  const repeatLabel = t(`repeatModes.${repeatMode}`);

  return (
    <motion.section
      id="music-player-panel"
      aria-label={t("player")}
      initial={{ opacity: 0, y: 10, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.97 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="absolute bottom-full right-0 mb-3 w-[min(18rem,calc(100vw-2rem))] overflow-hidden rounded-base border-2 border-border bg-secondary-background text-foreground shadow-shadow-lg sm:w-80"
    >
      <div className="flex items-center justify-between gap-3 border-b-2 border-border bg-main px-3 py-2.5 text-white sm:px-3.5">
        <div className="flex min-w-0 items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-wider sm:text-[11px]">
          <span
            className="music-equalizer"
            data-playing={isPlaying}
            aria-hidden="true"
          >
            <span className="music-equalizer-bar" />
            <span className="music-equalizer-bar" />
            <span className="music-equalizer-bar" />
            <span className="music-equalizer-bar" />
          </span>
          <span className="truncate">{t("nowPlaying")}</span>
        </div>

        {/* Close button */}
        <motion.button
          type="button"
          onClick={onClose}
          whileTap={{ scale: 0.94 }}
          aria-label={t("close")}
          title={t("close")}
          className="size-6 sm:size-7 shrink-0 rounded-base border-2 border-border bg-secondary-background text-main shadow-shadow-sm hover:bg-background flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <X className="size-3.5 sm:size-4" aria-hidden="true" />
        </motion.button>
      </div>

      {/* Content */}
      <div className="p-3 sm:p-4">
        <h2 className="mb-3 truncate font-heading text-sm font-bold sm:text-base">
          {track.title}
        </h2>

        {/* Music progress */}
        <div className="mb-3">
          <label className="sr-only" htmlFor="music-progress">
            {t("progress")}
          </label>
          <input
            id="music-progress"
            title={t("progress")}
            type="range"
            min={0}
            max={progressMax}
            step={1}
            value={progressTime}
            disabled={!hasDuration}
            onChange={(event) => onSeek(Number(event.target.value))}
            style={{ background: rangeBackground(progressTime, progressMax) }}
            className="music-range w-full disabled:cursor-not-allowed disabled:opacity-50"
          />
          <div
            className="mt-1 flex justify-between font-mono text-[10px] tabular-nums text-foreground/55"
            aria-hidden="true"
          >
            <span>{formatTime(currentTime)}</span>
            <span>{hasDuration ? formatTime(duration) : "--:--"}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="mb-3 flex items-center justify-between gap-1">
          {/* Shuffle button */}
          <motion.button
            type="button"
            onClick={onToggleShuffle}
            whileTap={{ scale: 0.94 }}
            aria-label={t("shuffle")}
            aria-pressed={isShuffle}
            title={t("shuffle")}
            className={`${MODE_BUTTON_CLASS} ${
              isShuffle
                ? "bg-main text-white hover:bg-main/90"
                : "bg-background text-foreground hover:bg-main hover:text-white"
            }`}
          >
            <Shuffle className="size-3.5 sm:size-4" aria-hidden="true" />
          </motion.button>

          {/* Previous button */}
          <button
            type="button"
            onClick={onPrevious}
            aria-label={t("previous")}
            title={t("previous")}
            className={CONTROL_BUTTON_CLASS}
          >
            <SkipBack className="size-3.5 sm:size-4" aria-hidden="true" />
          </button>

          {/* Play/Pause button */}
          <motion.button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? t("pause") : t("play")}
            title={isPlaying ? t("pause") : t("play")}
            whileTap={{ scale: 0.94 }}
            className="size-10 sm:size-11 shrink-0 rounded-full border-2 border-border bg-main text-white shadow-shadow-sm hover:shadow-shadow flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {isPlaying ? (
              <Pause
                className="size-3.5 sm:size-4 fill-current"
                aria-hidden="true"
              />
            ) : (
              <Play
                className="size-3.5 sm:size-4 fill-current"
                aria-hidden="true"
              />
            )}
          </motion.button>

          {/* Next button */}
          <button
            type="button"
            onClick={onNext}
            aria-label={t("next")}
            title={t("next")}
            className={CONTROL_BUTTON_CLASS}
          >
            <SkipForward className="size-3.5 sm:size-4" aria-hidden="true" />
          </button>

          {/* Repeat button */}
          <motion.button
            type="button"
            onClick={onToggleRepeat}
            whileTap={{ scale: 0.94 }}
            aria-label={`${t("repeat")}: ${repeatLabel}`}
            aria-pressed={repeatMode !== "off"}
            title={repeatLabel}
            className={`${MODE_BUTTON_CLASS} ${
              repeatMode !== "off"
                ? "bg-main text-white hover:bg-main/90"
                : "bg-background text-foreground hover:bg-main hover:text-white"
            }`}
          >
            {repeatMode === "track" ? (
              <Repeat1 className="size-3.5 sm:size-4" aria-hidden="true" />
            ) : (
              <Repeat className="size-3.5 sm:size-4" aria-hidden="true" />
            )}
          </motion.button>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-2 border-t border-border/40 pt-3">
          {volumePercent === 0 ? (
            <VolumeX
              className="size-3.5 sm:size-4 shrink-0 text-foreground/70"
              aria-hidden="true"
            />
          ) : (
            <Volume2
              className="size-3.5 sm:size-4 shrink-0 text-foreground/70"
              aria-hidden="true"
            />
          )}
          <label className="sr-only" htmlFor="music-volume">
            {t("volume")}
          </label>
          <input
            id="music-volume"
            title={t("volume")}
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(event) => onVolumeChange(Number(event.target.value))}
            style={{ background: rangeBackground(volume, 1) }}
            className="music-range min-w-0 flex-1"
          />
          <span
            className="min-w-8 text-right font-mono text-[10px] font-bold tabular-nums sm:min-w-9 sm:text-[11px]"
            aria-live="polite"
          >
            {volumePercent}%
          </span>
        </div>
      </div>
    </motion.section>
  );
}
