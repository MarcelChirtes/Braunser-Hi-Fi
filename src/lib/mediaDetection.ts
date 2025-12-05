import type { TrackType } from "../types/media";

export function detectTrackType(url: string): TrackType {
  const u = url.toLowerCase();

  if (u.includes("youtube.com") || u.includes("youtu.be")) return "youtube";
  if (u.includes("soundcloud.com")) return "soundcloud";
  if (u.includes("spotify.com")) return "spotify";
  if (u.includes("vimeo.com")) return "vimeo";

  if (
    u.endsWith(".mp3") ||
    u.endsWith(".ogg") ||
    u.endsWith(".wav") ||
    u.includes("stream")
  ) {
    return "direct";
  }

  return "direct";
}
