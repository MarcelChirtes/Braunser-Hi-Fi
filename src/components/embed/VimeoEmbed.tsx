import { useEffect, useRef } from "react";
import Player from "@vimeo/player";
import type { EmbedAPI, EmbedProps } from "./types";

export function VimeoEmbed({
  url,
  playing,
  volume,
  onAPI,
  onReady,
  onEnd,
  onProgress,
  onDuration,
}: EmbedProps & { onAPI?: (api: EmbedAPI | null) => void }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<any>(null);
  const playingRef = useRef(playing);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    if (!ref.current) return;
    playerRef.current = new Player(ref.current, {
      url: url as any,
      controls: false,
    });

    playerRef.current.ready().then(async () => {
      playerRef.current.setVolume(volume);
      onAPI?.(api());
      onReady?.();

      const dur = await playerRef.current.getDuration();
      if (dur && onDuration) onDuration(dur);

      playerRef.current.on("ended", () => onEnd?.());
      playerRef.current.on("timeupdate", (d: any) => onProgress?.(d.seconds));
      if (playingRef.current) {
        playerRef.current.play();
      }
    });

      return () => {
        // Cleanup Vimeo player on unmount
        try {
          if (playerRef.current && typeof playerRef.current.destroy === 'function') {
            playerRef.current.destroy();
          }
        } catch (e) {
          // Silently ignore cleanup errors
        }
        playerRef.current = null;
      };
  }, [url]);

  useEffect(() => {
    if (!playerRef.current) return;
    if (playing) playerRef.current.play();
    else playerRef.current.pause();
  }, [playing]);

  useEffect(() => {
    if (!playerRef.current) return;
    playerRef.current.setVolume(volume);
  }, [volume]);

  function api(): EmbedAPI {
    return {
      play: () => playerRef.current?.play(),
      pause: () => playerRef.current?.pause(),
      seek: (sec) => playerRef.current?.setCurrentTime(sec),
      setVolume: (v) => playerRef.current?.setVolume(v),
    };
  }

  return <div ref={ref} style={{ width: "100%", height: "300px" }} />;
}
