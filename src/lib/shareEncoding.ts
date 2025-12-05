import type { Playlist } from "../types/media";

function encodeUTF8(str: string) {
  return btoa(unescape(encodeURIComponent(str)));
}

function decodeUTF8(b64: string) {
  return decodeURIComponent(escape(atob(b64)));
}

export function encodePlaylist(playlist: Playlist): string {
  const data = {
    name: playlist.name,
    tracks: playlist.tracks,
  };
  const json = JSON.stringify(data);
  return encodeUTF8(json);
}

export function decodePlaylist(encoded: string): { name: string; tracks: any[] } | null {
  try {
    const json = decodeUTF8(encoded);
    const obj = JSON.parse(json);
    if (!obj.name || !Array.isArray(obj.tracks)) return null;
    return obj;
  } catch {
    return null;
  }
}
