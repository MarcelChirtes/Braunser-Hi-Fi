import type { TrackType } from "../types/media";

export interface OEmbedResult {
  title?: string;
  thumbnail_url?: string;
  duration?: number;
}

export function getOEmbedEndpoint(type: TrackType, url: string): string | null {
  if (type === "youtube") {
    return `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`;
  }
  if (type === "soundcloud") {
    return `https://soundcloud.com/oembed?url=${encodeURIComponent(url)}&format=json`;
  }
  if (type === "vimeo") {
    return `https://vimeo.com/api/oembed.json?url=${encodeURIComponent(url)}`;
  }
  if (type === "spotify") {
    return `https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`;
  }
  return null;
}

export async function fetchOEmbed(type: TrackType, url: string): Promise<OEmbedResult | null> {
  const endpoint = getOEmbedEndpoint(type, url);
  if (!endpoint) return null;
  try {
    const res = await fetch(endpoint);
    if (!res.ok) return null;
    return (await res.json()) as OEmbedResult;
  } catch {
    return null;
  }
}
