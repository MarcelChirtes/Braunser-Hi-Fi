import type { Playlist } from "../types/media";

export function exportPlaylistToJSON(playlist: Playlist): string {
  const data = {
    name: playlist.name,
    tracks: playlist.tracks,
    createdAt: playlist.createdAt,
    updatedAt: playlist.updatedAt,
  };
  return JSON.stringify(data, null, 2);
}

export function downloadJSON(filename: string, json: string) {
  const blob = new Blob([json], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
