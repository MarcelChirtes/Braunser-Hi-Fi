import { create } from "zustand";
import type { RepeatMode } from "../types/media";

interface PlayerState {
  currentTrackIndex: number;
  isPlaying: boolean;
  volume: number; // 0–1
  shuffle: boolean;
  repeat: RepeatMode;
  crossfadeSeconds: number;

  currentTime: number;
  duration: number;
  pendingSeekSeconds: number | null;

  setCurrentTrackIndex: (index: number) => void;
  setIsPlaying: (playing: boolean) => void;
  togglePlayPause: () => void;
  nextTrack: (playlistLength: number) => void;
  prevTrack: (playlistLength: number) => void;
  setVolume: (volume: number) => void;
  toggleShuffle: () => void;
  setRepeat: (mode: RepeatMode) => void;
  setCrossfadeSeconds: (seconds: number) => void;

  setCurrentTime: (t: number) => void;
  setDuration: (d: number) => void;
  requestSeek: (seconds: number) => void;
  clearPendingSeek: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentTrackIndex: 0,
  isPlaying: false,
  volume: 1,
  shuffle: false,
  repeat: "off",
  crossfadeSeconds: 0,

  currentTime: 0,
  duration: 0,
  pendingSeekSeconds: null,

  setCurrentTrackIndex: (index) => set({ currentTrackIndex: index }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  togglePlayPause: () => set({ isPlaying: !get().isPlaying }),

  nextTrack: (playlistLength) => {
    const { currentTrackIndex, repeat, shuffle } = get();
    if (playlistLength === 0) return;

    if (repeat === "one") {
      set({ isPlaying: true, currentTime: 0 });
      return;
    }

    if (shuffle) {
      const randomIndex = Math.floor(Math.random() * playlistLength);
      set({ currentTrackIndex: randomIndex, isPlaying: true, currentTime: 0 });
      return;
    }

    let nextIndex = currentTrackIndex + 1;
    if (nextIndex >= playlistLength) {
      if (repeat === "all") {
        nextIndex = 0;
      } else {
        nextIndex = playlistLength - 1;
        set({ isPlaying: false });
      }
    }

    set({ currentTrackIndex: nextIndex, isPlaying: true, currentTime: 0 });
  },

  prevTrack: (playlistLength) => {
    if (playlistLength === 0) return;
    const { currentTrackIndex } = get();
    let prevIndex = currentTrackIndex - 1;
    if (prevIndex < 0) prevIndex = 0;
    set({ currentTrackIndex: prevIndex, isPlaying: true, currentTime: 0 });
  },

  setVolume: (volume) => set({ volume }),
  toggleShuffle: () => set({ shuffle: !get().shuffle }),
  setRepeat: (mode) => set({ repeat: mode }),
  setCrossfadeSeconds: (seconds) => set({ crossfadeSeconds: seconds }),

  setCurrentTime: (t) => set({ currentTime: t }),
  setDuration: (d) => set({ duration: d }),
  requestSeek: (seconds) => set({ pendingSeekSeconds: seconds }),
  clearPendingSeek: () => set({ pendingSeekSeconds: null }),
}));
