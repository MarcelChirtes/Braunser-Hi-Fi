import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { usePlaylistsStore } from "../../state/usePlaylistsStore";
import { TrackForm } from "./TrackForm";
import { TrackList } from "./TrackList";
import { NowPlayingEmbed } from "../player/NowPlayingEmbed";
import { ShareControls } from "../share/ShareControls";

export function PlaylistEditor() {
  const { id } = useParams<{ id: string }>();
  const playlists = usePlaylistsStore((s) => s.playlists);
  const renamePlaylist = usePlaylistsStore((s) => s.renamePlaylist);
  const setCurrentPlaylistId = usePlaylistsStore((s) => s.setCurrentPlaylistId);
  const navigate = useNavigate();

  const playlist = playlists.find((p) => p.id === id);

  useEffect(() => {
    if (playlist) {
      setCurrentPlaylistId(playlist.id);
      return;
    }

    if (playlists.length > 0) {
      const fallbackId = playlists[0].id;
      setCurrentPlaylistId(fallbackId);
      navigate(`/playlist/${fallbackId}`, { replace: true });
    } else {
      setCurrentPlaylistId(undefined);
      navigate("/", { replace: true });
    }
  }, [playlist, playlists, setCurrentPlaylistId, navigate]);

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
        <div style={{ display: "flex", alignItems: "center", flex: 1, gap: 8 }}>
          {!readOnly && (
            <span
              aria-hidden="true"
              title="Title is editable"
              style={{ fontSize: 14, opacity: 0.6 }}
            >
              ✎
            </span>
          )}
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
        </div>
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
