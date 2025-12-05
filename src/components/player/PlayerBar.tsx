import { usePlaylistsStore } from "../../state/usePlaylistsStore";
import { usePlayerStore } from "../../state/usePlayerStore";
import { TransportControls } from "./TransportControls";
import { VolumeKnob } from "./VolumeKnob";
import { SeekSlider } from "./SeekSlider";

export function PlayerBar() {
  const { playlists, currentPlaylistId } = usePlaylistsStore((s) => ({
    playlists: s.playlists,
    currentPlaylistId: s.currentPlaylistId,
  }));
  const { currentTrackIndex } = usePlayerStore();

  const playlist = playlists.find((p) => p.id === currentPlaylistId);
  const track = playlist?.tracks[currentTrackIndex];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "2fr 2fr 1fr",
        alignItems: "center",
        gap: 16,
      }}
    >
      <div>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.18em" }}>
          Now Playing
        </div>
        <div style={{ fontSize: 14, fontWeight: 500 }}>
          {track ? track.title : "No track selected"}
        </div>
        <div style={{ fontSize: 11, opacity: 0.7 }}>
          {playlist ? playlist.name : "No playlist"}
        </div>
      </div>

      <div>
        <TransportControls playlistLength={playlist?.tracks.length ?? 0} />
        <SeekSlider />
      </div>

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
    </div>
  );
}
