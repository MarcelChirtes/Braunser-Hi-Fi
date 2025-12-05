import { create } from "zustand";
import { nanoid } from "nanoid";
import type { Playlist, Track } from "../types/media";

interface PlaylistsState {
  playlists: Playlist[];
  currentPlaylistId?: string;
  initFromStorage: () => void;
  createPlaylist: (name: string) => string;
  renamePlaylist: (id: string, name: string) => void;
  deletePlaylist: (id: string) => void;
  duplicatePlaylist: (id: string) => string | undefined;
  setCurrentPlaylistId: (id: string) => void;
  addTrack: (playlistId: string, track: Omit<Track, "id">) => void;
  removeTrack: (playlistId: string, trackId: string) => void;
  reorderTracks: (playlistId: string, fromIndex: number, toIndex: number) => void;
  updateTrack: (playlistId: string, trackId: string, patch: Partial<Track>) => void;
}

const STORAGE_KEY = "browser-radio-playlists";

function persist(playlists: Playlist[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(playlists));
  } catch (e) {
    console.warn("Could not persist playlists", e);
  }
}

export const usePlaylistsStore = create<PlaylistsState>((set, get) => ({
  playlists: [],
  currentPlaylistId: undefined,

  initFromStorage: () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        // Create default playlist if none exist
        const now = Date.now();
        const playlistId = nanoid();
        const defaultPlaylist: Playlist = {
          id: playlistId,
          name: "Bangers",
          tracks: [
            {
              id: nanoid(),
              title: "Africa",
              artist: "Toto",
              type: "youtube",
              url: "https://www.youtube.com/watch?v=FTQbiNvZqaY",
              thumbnail: "https://img.youtube.com/vi/FTQbiNvZqaY/hqdefault.jpg",
              duration: 295,
              createdAt: now,
            },
            {
              id: nanoid(),
              title: "Eye of the Tiger",
              artist: "Survivor",
              type: "youtube",
              url: "https://www.youtube.com/watch?v=btPJPFnesV4",
              thumbnail: "https://img.youtube.com/vi/btPJPFnesV4/hqdefault.jpg",
              duration: 247,
              createdAt: now,
            },
            {
              id: nanoid(),
              title: "Never Gonna Give You Up",
              artist: "Rick Astley",
              type: "youtube",
              url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
              thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
              duration: 213,
              createdAt: now,
            },
            {
              id: nanoid(),
              title: "Don't Stop Believin'",
              artist: "Journey",
              type: "youtube",
              url: "https://www.youtube.com/watch?v=1k8craCGpgs",
              thumbnail: "https://img.youtube.com/vi/1k8craCGpgs/hqdefault.jpg",
              duration: 251,
              createdAt: now,
            },
            {
              id: nanoid(),
              title: "Bohemian Rhapsody",
              artist: "Queen",
              type: "youtube",
              url: "https://www.youtube.com/watch?v=fJ9rUzIMcZQ",
              thumbnail: "https://img.youtube.com/vi/fJ9rUzIMcZQ/hqdefault.jpg",
              duration: 354,
              createdAt: now,
            },
            {
              id: nanoid(),
              title: "Stairway to Heaven",
              artist: "Led Zeppelin",
              type: "youtube",
              url: "https://www.youtube.com/watch?v/QkF3oxziUI4",
              thumbnail: "https://img.youtube.com/vi/QkF3oxziUI4/hqdefault.jpg",
              duration: 482,
              createdAt: now,
            },
            {
              id: nanoid(),
              title: "Imagine",
              artist: "John Lennon",
              type: "youtube",
              url: "https://www.youtube.com/watch?v=YkgkThdzX-8",
              thumbnail: "https://img.youtube.com/vi/YkgkThdzX-8/hqdefault.jpg",
              duration: 183,
              createdAt: now,
            },
            {
              id: nanoid(),
              title: "Hotel California",
              artist: "Eagles",
              type: "youtube",
              url: "https://www.youtube.com/watch?v=BWdLt3Afjrg",
              thumbnail: "https://img.youtube.com/vi/BWdLt3Afjrg/hqdefault.jpg",
              duration: 391,
              createdAt: now,
            },
            {
              id: nanoid(),
              title: "Smells Like Teen Spirit",
              artist: "Nirvana",
              type: "youtube",
              url: "https://www.youtube.com/watch?v=hTWKbfoikeg",
              thumbnail: "https://img.youtube.com/vi/hTWKbfoikeg/hqdefault.jpg",
              duration: 301,
              createdAt: now,
            },
            {
              id: nanoid(),
              title: "Like a Rolling Stone",
              artist: "Bob Dylan",
              type: "youtube",
              url: "https://www.youtube.com/watch?v=IwOfCgkyEj0",
              thumbnail: "https://img.youtube.com/vi/IwOfCgkyEj0/hqdefault.jpg",
              duration: 369,
              createdAt: now,
            },
          ]
          ,
          createdAt: now,
          updatedAt: now,
        };
        persist([defaultPlaylist]);
        set({ playlists: [defaultPlaylist], currentPlaylistId: playlistId });
        return;
      }
      const playlists: Playlist[] = JSON.parse(raw);
      set({ playlists, currentPlaylistId: playlists[0]?.id });
    } catch (e) {
      console.warn("Failed to load playlists", e);
    }
  },

  createPlaylist: (name) => {
    const now = Date.now();
    const id = nanoid();
    const playlist: Playlist = {
      id,
      name: name || "New Playlist",
      tracks: [],
      createdAt: now,
      updatedAt: now,
    };
    const playlists = [...get().playlists, playlist];
    persist(playlists);
    set({ playlists, currentPlaylistId: id });
    return id;
  },

  renamePlaylist: (id, name) => {
    const playlists = get().playlists.map((pl) =>
      pl.id === id ? { ...pl, name, updatedAt: Date.now() } : pl
    );
    persist(playlists);
    set({ playlists });
  },

  deletePlaylist: (id) => {
    const playlists = get().playlists.filter((pl) => pl.id !== id);
    persist(playlists);
    const currentPlaylistId = playlists[0]?.id;
    set({ playlists, currentPlaylistId });
  },

  duplicatePlaylist: (id) => {
    const source = get().playlists.find((pl) => pl.id === id);
    if (!source) return;
    const now = Date.now();
    const newId = nanoid();
    const copy: Playlist = {
      ...source,
      id: newId,
      name: `${source.name} (Copy)`,
      createdAt: now,
      updatedAt: now,
      tracks: source.tracks.map((t) => ({ ...t, id: nanoid() })),
    };
    const playlists = [...get().playlists, copy];
    persist(playlists);
    set({ playlists, currentPlaylistId: newId });
    return newId;
  },

  setCurrentPlaylistId: (id) => set({ currentPlaylistId: id }),

  addTrack: (playlistId, track) => {
    const playlists = get().playlists.map((pl) => {
      if (pl.id !== playlistId) return pl;
      const newTrack: Track = { ...track, id: nanoid() };
      return {
        ...pl,
        tracks: [...pl.tracks, newTrack],
        updatedAt: Date.now(),
      };
    });
    persist(playlists);
    set({ playlists });
  },

  removeTrack: (playlistId, trackId) => {
    const playlists = get().playlists.map((pl) =>
      pl.id === playlistId
        ? {
          ...pl,
          tracks: pl.tracks.filter((t) => t.id !== trackId),
          updatedAt: Date.now(),
        }
        : pl
    );
    persist(playlists);
    set({ playlists });
  },

  reorderTracks: (playlistId, fromIndex, toIndex) => {
    const playlists = get().playlists.map((pl) => {
      if (pl.id !== playlistId) return pl;
      const tracks = [...pl.tracks];
      const [moved] = tracks.splice(fromIndex, 1);
      tracks.splice(toIndex, 0, moved);
      return { ...pl, tracks, updatedAt: Date.now() };
    });
    persist(playlists);
    set({ playlists });
  },

  updateTrack: (playlistId, trackId, patch) => {
    const playlists = get().playlists.map((pl) =>
      pl.id === playlistId
        ? {
          ...pl,
          tracks: pl.tracks.map((t) =>
            t.id === trackId ? { ...t, ...patch } : t
          ),
          updatedAt: Date.now(),
        }
        : pl
    );
    persist(playlists);
    set({ playlists });
  },
}));
