import { useEffect, useRef } from "react";
import type { EmbedAPI, EmbedProps } from "./types";

export function DirectAudioEmbed({
  url,
  playing,
  volume,
  startSeconds = 0,
  endSeconds,
  onAPI,
  onReady,
  onEnd,
  onProgress,
  onDuration,
}: EmbedProps & { onAPI?: (api: EmbedAPI | null) => void }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const playingRef = useRef(playing);

  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;

    a.volume = volume;
    a.currentTime = startSeconds;

    a.onloadedmetadata = () => {
      if (a.duration && onDuration) onDuration(a.duration);
      if (playingRef.current) {
        void a.play();
      }
    };

    onAPI?.(api());
    onReady?.();

    timerRef.current = window.setInterval(() => {
      if (!audioRef.current) return;
      onProgress?.(audioRef.current.currentTime);
      if (endSeconds && audioRef.current.currentTime >= endSeconds) {
        audioRef.current.pause();
        audioRef.current.currentTime = startSeconds;
        onEnd?.();
      }
    }, 500);

    return () => {
      if (timerRef.current != null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) void a.play();
    else a.pause();
  }, [playing]);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.volume = volume;
  }, [volume]);

  function api(): EmbedAPI {
    return {
      play: () => audioRef.current?.play(),
      pause: () => audioRef.current?.pause(),
      seek: (sec) => {
        if (audioRef.current) audioRef.current.currentTime = sec;
      },
      setVolume: (v) => {
        if (audioRef.current) audioRef.current.volume = v;
      },
    };
  }

  return <audio ref={audioRef} src={url} controls style={{ width: "100%" }} />;
}
