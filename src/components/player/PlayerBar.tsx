import { useMemo } from "react";
import { usePlaylistsStore } from "../../state/usePlaylistsStore";
import { usePlayerStore } from "../../state/usePlayerStore";
import { useUiStore } from "../../state/useUiStore";
import { TransportControls } from "./TransportControls";
import { VolumeKnob } from "./VolumeKnob";

interface Props {
  compact?: boolean;
}

export function PlayerBar({ compact = false }: Props) {
  const playlists = usePlaylistsStore((s) => s.playlists);
  const currentPlaylistId = usePlaylistsStore((s) => s.currentPlaylistId);
  const { currentTrackIndex, currentTime, duration } = usePlayerStore();

  const playlist = playlists.find((p) => p.id === currentPlaylistId);
  const track = playlist?.tracks[currentTrackIndex];
  const { pipActive, togglePip } = useUiStore();

  const gridTemplate = useMemo(() => {
    if (compact) return "1fr";
    return "2fr 2fr 1fr";
  }, [compact]);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: gridTemplate,
        alignItems: compact ? "stretch" : "center",
        gap: 16,
        textAlign: compact ? "center" : "left",
      }}
    >
      <div>
        <div
          style={{
            fontSize: 12,
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            opacity: 0.8,
            display: "flex",
            alignItems: "center",
            justifyContent: compact ? "center" : "flex-start",
            gap: 8,
          }}
        >
          Now Playing
          {!compact && (
            <button
              type="button"
              onClick={togglePip}
              className="pip-button"
              aria-pressed={pipActive}
              aria-label="Toggle picture-in-picture player"
            >
              ⤢
            </button>
          )}
        </div>
        <div style={{ fontSize: compact ? 24 : 20, fontWeight: 600 }}>
          {track ? track.title : "No track selected"}
        </div>
        <div style={{ fontSize: compact ? 14 : 13, opacity: 0.8 }}>
          {track?.artist ? track.artist : playlist ? playlist.name : "No playlist"}
        </div>
      </div>

      <div>
        <TransportControls />
        <div
          style={{
            marginTop: 8,
            display: "flex",
            justifyContent: "center",
            fontSize: 11,
            opacity: 0.75,
            letterSpacing: "0.1em",
          }}
        >
          <span>
            {formatTime(currentTime)} / {duration ? formatTime(duration) : "--:--"}
          </span>
        </div>
      </div>

      {!compact && (
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: 16,
          }}
        >
          <VolumeKnob />
        </div>
      )}
    </div>
  );
}

function formatTime(sec: number) {
  if (!isFinite(sec) || sec < 0) return "--:--";
  const seconds = Math.floor(sec % 60);
  const minutes = Math.floor(sec / 60);
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}
