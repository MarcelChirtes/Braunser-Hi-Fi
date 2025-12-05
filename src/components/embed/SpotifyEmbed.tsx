import { useEffect, useRef } from "react";
import type { EmbedAPI, EmbedProps } from "./types";

export function SpotifyEmbed({
  url,
  onAPI,
  onReady,
}: EmbedProps & { onAPI?: (api: EmbedAPI | null) => void }) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    const api: EmbedAPI = {
      play: () => console.warn("Spotify embed cannot play() via API"),
      pause: () => console.warn("Spotify embed cannot pause() via API"),
      seek: () => console.warn("Spotify embed cannot seek() via API"),
      setVolume: () => {},
    };
    onAPI?.(api);
    onReady?.();
  }, [url]);

  return (
    <iframe
      ref={iframeRef}
      style={{ borderRadius: 14, width: "100%", height: "152px" }}
      src={`https://open.spotify.com/embed/track/${extractId(url)}?utm_source=oembed`}
      frameBorder="0"
      allow="encrypted-media"
    ></iframe>
  );
}

function extractId(url: string) {
  const match = url.match(/track\/([^?]+)/);
  return match ? match[1] : "";
}
