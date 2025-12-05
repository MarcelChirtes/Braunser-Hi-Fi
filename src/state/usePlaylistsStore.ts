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
      if (!raw) return;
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
