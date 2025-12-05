import { useEffect, useRef, useState } from "react";
import { usePlaylistsStore } from "../../state/usePlaylistsStore";
import { usePlayerStore } from "../../state/usePlayerStore";
import { MediaFrame } from "../embed/MediaFrame";
import type { EmbedAPI } from "../embed/types";

export function NowPlayingEmbed() {
  const playlists = usePlaylistsStore((s) => s.playlists);
  const currentPlaylistId = usePlaylistsStore((s) => s.currentPlaylistId);

  const {
    currentTrackIndex,
    isPlaying,
    volume,
    currentTime,
    setCurrentTime,
    duration,
    setDuration,
    pendingSeekSeconds,
    clearPendingSeek,
    crossfadeSeconds,
    nextTrack,
  } = usePlayerStore();

  const playlist = playlists.find((p) => p.id === currentPlaylistId);
  const track = playlist?.tracks[currentTrackIndex];

  const apiRef = useRef<EmbedAPI | null>(null);
  const [crossfaded, setCrossfaded] = useState(false);

  useEffect(() => {
    setCrossfaded(false);
  }, [track?.id]);

  useEffect(() => {
    if (pendingSeekSeconds == null) return;
    apiRef.current?.seek(pendingSeekSeconds);
    clearPendingSeek();
  }, [pendingSeekSeconds]);

  const playlistLength = playlist?.tracks.length ?? 0;

  return (
    <div className="braun-card" style={{ marginBottom: 16 }}>
      {track ? (
        <MediaFrame
          url={track.url}
          playing={isPlaying}
          volume={volume}
          startSeconds={track.startSeconds}
          endSeconds={track.endSeconds}
          onAPI={(api) => {
            apiRef.current = api;
          }}
          onReady={() => {}}
          onDuration={(d) => {
            setDuration(d);
          }}
          onProgress={(t) => {
            setCurrentTime(t);

            if (duration > 0 && crossfadeSeconds > 0 && !crossfaded) {
              if (duration - t <= crossfadeSeconds) {
                setCrossfaded(true);
                nextTrack(playlistLength);
              }
            }
          }}
          onEnd={() => {
            if (!crossfaded) {
              nextTrack(playlistLength);
            }
          }}
        />
      ) : (
        <div style={{ textAlign: "center", fontSize: 13 }}>
          No track selected. Choose a track to start playback.
        </div>
      )}
    </div>
  );
}
