import { useParams } from "react-router-dom";
import { usePlaylistsStore } from "../../state/usePlaylistsStore";
import { TrackForm } from "./TrackForm";
import { TrackList } from "./TrackList";
import { NowPlayingEmbed } from "../player/NowPlayingEmbed";
import { ShareControls } from "../share/ShareControls";

export function PlaylistEditor() {
  const { id } = useParams<{ id: string }>();
  const { playlists, renamePlaylist } = usePlaylistsStore();

  const playlist = playlists.find((p) => p.id === id);

  if (!playlist) {
    return <div className="braun-card">Playlist not found.</div>;
  }

  const readOnly = playlist.readOnly === true;

  return (
    <div className="braun-card">
      <div
        style={{
          display: "flex",
          gap: 12,
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <input
          style={{
            fontSize: 20,
            border: "none",
            outline: "none",
            background: "transparent",
            fontWeight: 500,
            flex: 1,
          }}
          value={playlist.name}
          onChange={(e) => !readOnly && renamePlaylist(playlist.id, e.target.value)}
          readOnly={readOnly}
        />
        <ShareControls playlist={playlist} readOnly={readOnly} />
      </div>

      {readOnly && (
        <div
          style={{
            fontSize: 11,
            opacity: 0.7,
            marginBottom: 8,
            textTransform: "uppercase",
            letterSpacing: "0.14em",
          }}
        >
          Read-only shared playlist (clone to edit)
        </div>
      )}

      <NowPlayingEmbed />

      {!readOnly && <TrackForm playlistId={playlist.id} />}
      <TrackList playlist={playlist} readOnly={readOnly} />
    </div>
  );
}
