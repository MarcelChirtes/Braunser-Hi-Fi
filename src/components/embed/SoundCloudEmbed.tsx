import { useEffect, useRef } from "react";
import type { EmbedAPI, EmbedProps } from "./types";

declare global {
  interface Window {
    SC: any;
  }
}

export function SoundCloudEmbed({
  url,
  playing,
  volume,
  onAPI,
  onReady,
  onEnd,
  onProgress,
  onDuration, // unused for now
}: EmbedProps & { onAPI?: (api: EmbedAPI | null) => void }) {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const widgetRef = useRef<any>(null);
  const playingRef = useRef(playing);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    if (!window.SC) {
      const s = document.createElement("script");
      s.src = "https://w.soundcloud.com/player/api.js";
      document.body.appendChild(s);
      s.onload = init;
    } else {
      init();
    }

    function init() {
      if (!iframeRef.current || !window.SC) return;
      widgetRef.current = window.SC.Widget(iframeRef.current);

      widgetRef.current.bind(window.SC.Widget.Events.READY, () => {
        widgetRef.current.setVolume(volume);
        onAPI?.(api());
        onReady?.();
        if (playingRef.current) {
          widgetRef.current.play();
        }
      });

      widgetRef.current.bind(window.SC.Widget.Events.FINISH, () => {
        onEnd?.();
      });

      widgetRef.current.bind(window.SC.Widget.Events.PLAY_PROGRESS, (d: any) => {
        onProgress?.(d.currentPosition / 1000);
      });
    }
  }, [url]);

  useEffect(() => {
    if (!widgetRef.current) return;
    if (playing) widgetRef.current.play();
    else widgetRef.current.pause();
  }, [playing]);

  useEffect(() => {
    if (!widgetRef.current) return;
    widgetRef.current.setVolume(volume);
  }, [volume]);

  function api(): EmbedAPI {
    return {
      play: () => widgetRef.current?.play(),
      pause: () => widgetRef.current?.pause(),
      seek: (sec) => widgetRef.current?.seekTo(sec * 1000),
      setVolume: (v) => widgetRef.current?.setVolume(v),
    };
  }

  return (
    <iframe
      ref={iframeRef}
      width="100%"
      height="200"
      scrolling="no"
      frameBorder="no"
      allow="autoplay"
      src={`https://w.soundcloud.com/player/?url=${encodeURIComponent(
        url
      )}&auto_play=false`}
    />
  );
}
