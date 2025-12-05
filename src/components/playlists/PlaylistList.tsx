import { useLocation, useNavigate } from "react-router-dom";
import { usePlaylistsStore } from "../../state/usePlaylistsStore";

export function PlaylistList() {
  const playlists = usePlaylistsStore((s) => s.playlists);
  const deletePlaylist = usePlaylistsStore((s) => s.deletePlaylist);
  const navigate = useNavigate();
  const location = useLocation();
  const viewingPlaylistId = location.pathname.startsWith("/playlist/")
    ? location.pathname.split("/")[2]
    : undefined;

  const handleRemove = (playlistId: string) => {
    deletePlaylist(playlistId);
    if (viewingPlaylistId === playlistId) {
      const nextId = usePlaylistsStore.getState().currentPlaylistId;
      if (nextId) {
        navigate(`/playlist/${nextId}`, { replace: true });
      } else {
        navigate("/", { replace: true });
      }
    }
  };

  return (
    <div className="braun-card">
      <h2 style={{ marginTop: 0, marginBottom: 12 }}>Playlists</h2>
      {playlists.length === 0 && (
        <p style={{ fontSize: 13, opacity: 0.8 }}>
          No playlists yet. Create one from the left panel.
        </p>
      )}
      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {playlists.map((pl) => (
          <li
            key={pl.id}
            style={{
              padding: "10px 12px",
              borderRadius: 12,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 14,
              background: "rgba(0, 0, 0, 0.04)",
              marginBottom: 8,
            }}
            onClick={() => navigate(`/playlist/${pl.id}`, { replace: true })}
          >
            <div style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: "block", fontWeight: 600 }}>{pl.name}</span>
              <span style={{ fontSize: 11, opacity: 0.7 }}>
                {pl.tracks.length} tracks
              </span>
            </div>
            <button
              className="braun-button"
              style={{ padding: "4px 12px", fontSize: 10, letterSpacing: "0.2em" }}
              onClick={(e) => {
                e.stopPropagation();
                handleRemove(pl.id);
              }}
              aria-label={`Remove ${pl.name}`}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
