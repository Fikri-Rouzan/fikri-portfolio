export interface MusicTrack {
  id: number;
  title: string;
  src: string;
}

export const MUSIC_TRACKS: MusicTrack[] = [
  {
    id: 1,
    title: "Beneath the Mask",
    src: "/assets/music/beneath-the-mask.mp3",
  },
  {
    id: 2,
    title: "Home",
    src: "/assets/music/home.mp3",
  },
  {
    id: 3,
    title: "Mori no Miyako",
    src: "/assets/music/mori-no-miyako.mp3",
  },
  {
    id: 4,
    title: "Royal Days",
    src: "/assets/music/royal-days.mp3",
  },
  {
    id: 5,
    title: "Vacation",
    src: "/assets/music/vacation.mp3",
  },
];
