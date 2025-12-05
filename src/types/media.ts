export type TrackType = "youtube" | "spotify" | "soundcloud" | "vimeo" | "direct";

export interface Track {
  id: string;
  url: string;
  type: TrackType;
  title: string;
  thumbnail?: string;
  duration?: number;
  startSeconds?: number;
  endSeconds?: number;
  artist?: string;
  createdAt?: number;
}

export interface Playlist {
  id: string;
  name: string;
  tracks: Track[];
  createdAt: number;
  updatedAt: number;
  // Optional flag for future read-only handling
  readOnly?: boolean;
}

export type RepeatMode = "off" | "one" | "all";
