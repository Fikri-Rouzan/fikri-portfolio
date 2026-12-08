"use client";

import * as React from "react";
import { AnimatePresence } from "motion/react";
import { usePathname } from "@/i18n/navigation";
import { MUSIC_TRACKS } from "@/data/music";
import { MusicPlayerPanel } from "@/components/music/music-player-panel";
import { MusicPlayerTrigger } from "@/components/music/music-player-trigger";

function getShuffledTrackIndexes(currentIndex: number) {
  const indexes = MUSIC_TRACKS.map((_, index) => index).filter(
    (index) => index !== currentIndex,
  );

  for (let index = indexes.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [indexes[index], indexes[randomIndex]] = [
      indexes[randomIndex],
      indexes[index],
    ];
  }

  return indexes;
}

export function MusicPlayer() {
  const pathname = usePathname();
  const audioRef = React.useRef<HTMLAudioElement>(null);
  const previousTrackId = React.useRef(MUSIC_TRACKS[0].id);
  const shuffledTrackIndexes = React.useRef<number[]>([]);
  const hasAutoPlayedOnFirstOpen = React.useRef(false);
  const [isOpen, setIsOpen] = React.useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [isShuffle, setIsShuffle] = React.useState(false);
  const [repeatMode, setRepeatMode] = React.useState<
    "off" | "playlist" | "track"
  >("off");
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
    let nextIndex: number;

    if (isShuffle) {
      if (shuffledTrackIndexes.current.length === 0) {
        shuffledTrackIndexes.current =
          getShuffledTrackIndexes(currentTrackIndex);
      }
      nextIndex = shuffledTrackIndexes.current.shift() ?? currentTrackIndex;
    } else {
      nextIndex = (currentTrackIndex + 1) % MUSIC_TRACKS.length;
    }

    setCurrentTrackIndex(nextIndex);
  };

  const handleTrackEnded = () => {
    if (repeatMode === "track") return;

    let nextIndex: number | undefined;

    if (isShuffle) {
      nextIndex = shuffledTrackIndexes.current.shift();
      if (nextIndex === undefined && repeatMode === "playlist") {
        shuffledTrackIndexes.current =
          getShuffledTrackIndexes(currentTrackIndex);
        nextIndex = shuffledTrackIndexes.current.shift();
      }
    } else if (currentTrackIndex < MUSIC_TRACKS.length - 1) {
      nextIndex = currentTrackIndex + 1;
    } else if (repeatMode === "playlist") {
      nextIndex = 0;
    }

    if (nextIndex === undefined) {
      setIsPlaying(false);
      return;
    }

    setCurrentTrackIndex(nextIndex);
    setIsPlaying(true);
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
    if (isShuffle) {
      shuffledTrackIndexes.current = [];
      setIsShuffle(false);
      return;
    }

    shuffledTrackIndexes.current = getShuffledTrackIndexes(currentTrackIndex);
    setIsShuffle(true);
  };

  const handleToggleRepeat = () => {
    setRepeatMode((mode) =>
      mode === "off" ? "playlist" : mode === "playlist" ? "track" : "off",
    );
  };

  const handleTogglePlayer = () => {
    if (isOpen) {
      setIsOpen(false);
      return;
    }

    setIsOpen(true);
    if (hasAutoPlayedOnFirstOpen.current) return;

    hasAutoPlayedOnFirstOpen.current = true;
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.ended) audio.currentTime = 0;
    if (audio.paused) audio.play().catch(() => setIsPlaying(false));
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
              repeatMode={repeatMode}
              currentTime={currentTime}
              duration={duration}
              volume={volume}
              onTogglePlay={handleTogglePlay}
              onPrevious={handlePrevious}
              onNext={handleNext}
              onSeek={handleSeek}
              onVolumeChange={handleVolumeChange}
              onToggleShuffle={handleToggleShuffle}
              onToggleRepeat={handleToggleRepeat}
              onClose={() => setIsOpen(false)}
            />
          )}
        </AnimatePresence>
        <MusicPlayerTrigger
          expanded={isOpen}
          isPlaying={isPlaying}
          onClick={handleTogglePlayer}
        />
      </div>

      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        loop={repeatMode === "track"}
        aria-hidden="true"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          setCurrentTime(audio.currentTime);
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            setDuration(audio.duration);
          }
        }}
        onLoadedMetadata={(event) => {
          const loadedDuration = event.currentTarget.duration;
          if (Number.isFinite(loadedDuration) && loadedDuration > 0) {
            setDuration(loadedDuration);
          }
        }}
        onDurationChange={(event) => {
          const changedDuration = event.currentTarget.duration;
          if (Number.isFinite(changedDuration) && changedDuration > 0) {
            setDuration(changedDuration);
          }
        }}
        onEnded={handleTrackEnded}
        onError={() => setIsPlaying(false)}
        className="hidden"
      />
    </div>
  );
}
