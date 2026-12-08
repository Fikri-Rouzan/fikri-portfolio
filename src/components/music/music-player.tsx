"use client";

import * as React from "react";
import { AnimatePresence } from "motion/react";
import { usePathname } from "@/i18n/navigation";
import { MUSIC_TRACKS } from "@/data/music";
import { MusicPlayerPanel } from "@/components/music/music-player-panel";
import { MusicPlayerTrigger } from "@/components/music/music-player-trigger";

function getRandomTrackIndex(currentIndex: number) {
  if (MUSIC_TRACKS.length < 2) return currentIndex;

  const availableIndexes = MUSIC_TRACKS.map((_, index) => index).filter(
    (index) => index !== currentIndex,
  );

  return availableIndexes[Math.floor(Math.random() * availableIndexes.length)];
}

export function MusicPlayer() {
  const pathname = usePathname();
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const previousTrackId = React.useRef(MUSIC_TRACKS[0].id);
  const [isOpen, setIsOpen] = React.useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isShuffle, setIsShuffle] = React.useState(false);
  const [isRepeat, setIsRepeat] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(0);
  const [volume, setVolume] = React.useState(0.15);

  const track = MUSIC_TRACKS[currentTrackIndex];

  React.useEffect(() => {
    const audio = audioRef.current;
    if (audio) audio.volume = volume;
  }, [volume]);

  React.useEffect(() => {
    const audio = audioRef.current;
    if (!audio || previousTrackId.current === track.id) return;

    previousTrackId.current = track.id;
    setCurrentTime(0);
    setDuration(0);
    audio.load();

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    }
  }, [isPlaying, track.id]);

  React.useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleNext = () => {
    const nextIndex = isShuffle
      ? getRandomTrackIndex(currentTrackIndex)
      : (currentTrackIndex + 1) % MUSIC_TRACKS.length;

    setCurrentTrackIndex(nextIndex);
  };

  const handlePrevious = () => {
    const audio = audioRef.current;

    if (audio && currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }

    setCurrentTrackIndex(
      (currentTrackIndex - 1 + MUSIC_TRACKS.length) % MUSIC_TRACKS.length,
    );
  };

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  };

  const handleToggleShuffle = () => {
    setIsShuffle((previous) => !previous);
  };

  const handleSeek = (time: number) => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = time;
    setCurrentTime(time);
  };

  const handleVolumeChange = (nextVolume: number) => {
    setVolume(nextVolume);
    if (audioRef.current) audioRef.current.volume = nextVolume;
  };

  if (pathname.startsWith("/preview")) return null;

  return (
    <div className="fixed right-4 bottom-[calc(env(safe-area-inset-bottom)+5rem)] z-60 sm:right-6 sm:bottom-[calc(env(safe-area-inset-bottom)+5.5rem)]">
      <div className="relative">
        <AnimatePresence>
          {isOpen && (
            <MusicPlayerPanel
              key="music-player-panel"
              track={track}
              isPlaying={isPlaying}
              isShuffle={isShuffle}
              isRepeat={isRepeat}
              currentTime={currentTime}
              duration={duration}
              volume={volume}
              onTogglePlay={handleTogglePlay}
              onPrevious={handlePrevious}
              onNext={handleNext}
              onSeek={handleSeek}
              onVolumeChange={handleVolumeChange}
              onToggleShuffle={handleToggleShuffle}
              onToggleRepeat={() => setIsRepeat((previous) => !previous)}
              onClose={() => setIsOpen(false)}
            />
          )}
        </AnimatePresence>
        <MusicPlayerTrigger
          expanded={isOpen}
          onClick={() => setIsOpen((previous) => !previous)}
        />
      </div>

      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        loop={isRepeat}
        aria-hidden="true"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(event) =>
          setCurrentTime(event.currentTarget.currentTime)
        }
        onLoadedMetadata={(event) => {
          const loadedDuration = event.currentTarget.duration;
          setDuration(Number.isFinite(loadedDuration) ? loadedDuration : 0);
        }}
        onEnded={() => {
          if (!isRepeat) handleNext();
        }}
        onError={() => setIsPlaying(false)}
        className="hidden"
      />
    </div>
  );
}
