import { useEffect, useRef } from "react";
import type { EmbedAPI, EmbedProps } from "./types";

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export function YoutubeEmbed({
  url,
  playing,
  volume,
  startSeconds,
  endSeconds,
  onAPI,
  onReady,
  onEnd,
  onProgress,
  onDuration,
}: EmbedProps & { onAPI?: (api: EmbedAPI | null) => void }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<any>(null);
  const progressTimer = useRef<number | null>(null);
  const readyRef = useRef(false);
  const playingRef = useRef(playing);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    if (!window.YT) {
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(s);
    }

    window.onYouTubeIframeAPIReady = () => createPlayer();
    if (window.YT && window.YT.Player) createPlayer();

    function createPlayer() {
      if (!containerRef.current) return;
      if (playerRef.current) return;

      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId: extractYouTubeId(url),
        playerVars: {
          autoplay: 0,
          controls: 0,
          start: startSeconds || 0,
        },
        events: {
          onReady: () => {
            const p = playerRef.current;
            readyRef.current = true;
            p.setVolume(volume * 100);
            const dur = p.getDuration?.();
            if (typeof dur === "number" && dur > 0 && onDuration) {
              onDuration(dur);
            }
            onReady?.();
            onAPI?.(apiMethods());
            startProgressTimer();
            if (playingRef.current) {
              p.playVideo();
            }
          },
          onStateChange: (e: any) => {
            if (e.data === window.YT.PlayerState.ENDED) {
              onEnd?.();
            }
          },
        },
      });
    }

    return () => {
      if (progressTimer.current != null) {
        window.clearInterval(progressTimer.current);
      }
    };
  }, []);

  useEffect(() => {
    const p = playerRef.current;
    if (!p || !readyRef.current) return;
    const videoId = extractYouTubeId(url);
    if (playingRef.current) {
      p.loadVideoById({ videoId, startSeconds: startSeconds || 0 });
    } else {
      p.cueVideoById({ videoId, startSeconds: startSeconds || 0 });
    }
  }, [url, startSeconds]);

  useEffect(() => {
    const p = playerRef.current;
    if (!p || !readyRef.current) return;
    if (playing) p.playVideo();
    else p.pauseVideo();
  }, [playing]);

  useEffect(() => {
    const p = playerRef.current;
    if (!p || !readyRef.current) return;
    p.setVolume(volume * 100);
  }, [volume]);

  function startProgressTimer() {
    if (progressTimer.current != null) {
      window.clearInterval(progressTimer.current);
    }
    progressTimer.current = window.setInterval(() => {
      const p = playerRef.current;
      if (!p) return;
      const t = p.getCurrentTime();
      onProgress?.(t);

      if (endSeconds && t >= endSeconds) {
        p.pauseVideo();
        p.seekTo(startSeconds || 0, true);
        onEnd?.();
      }
    }, 500);
  }

  function extractYouTubeId(u: string) {
    const match = u.match(/(?:v=|youtu\.be\/)([^&]+)/);
    return match ? match[1] : u;
  }

  function apiMethods(): EmbedAPI {
    return {
      play: () => playerRef.current?.playVideo(),
      pause: () => playerRef.current?.pauseVideo(),
      seek: (sec) => playerRef.current?.seekTo(sec, true),
      setVolume: (v) => playerRef.current?.setVolume(v * 100),
    };
  }

  return <div ref={containerRef} style={{ width: "100%", height: "300px" }} />;
}
