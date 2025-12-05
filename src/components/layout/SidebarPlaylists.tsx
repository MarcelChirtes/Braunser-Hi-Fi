import { useLocation, useNavigate } from "react-router-dom";
import { usePlaylistsStore } from "../../state/usePlaylistsStore";

export function SidebarPlaylists() {
  const playlists = usePlaylistsStore((s) => s.playlists);
  const currentPlaylistId = usePlaylistsStore((s) => s.currentPlaylistId);
  const createPlaylist = usePlaylistsStore((s) => s.createPlaylist);
  const setCurrentPlaylistId = usePlaylistsStore((s) => s.setCurrentPlaylistId);
  const deletePlaylist = usePlaylistsStore((s) => s.deletePlaylist);

  const navigate = useNavigate();
  const location = useLocation();
  const viewingPlaylistId = location.pathname.startsWith("/playlist/")
    ? location.pathname.split("/")[2]
    : undefined;

  const handleCreate = () => {
    const id = createPlaylist("New Playlist");
    navigate(`/playlist/${id}`, { replace: true });
  };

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
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ marginBottom: 12 }}>
        <h1
          style={{
            fontSize: 14,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            margin: 0,
            marginBottom: 8,
          }}
        >
          Braunser Hi-Fi
        </h1>
        <button
          className="braun-button braun-button--primary"
          onClick={handleCreate}
        >
          + Playlist
        </button>
      </div>

      <div style={{ flex: 1, overflowY: "auto" }}>
        {playlists.map((pl) => (
          <div
            key={pl.id}
            onClick={() => {
              setCurrentPlaylistId(pl.id);
              navigate(`/playlist/${pl.id}`, { replace: true });
            }}
            style={{
              padding: "10px 12px",
              marginBottom: 6,
              borderRadius: 20,
              fontSize: 12,
              cursor: "pointer",
              background:
                pl.id === currentPlaylistId
                  ? "rgba(0,0,0,0.2)"
                  : "rgba(0,0,0,0.04)",
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <span
              style={{
                flex: 1,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {pl.name}
            </span>
            <button
              className="braun-button"
              style={{ padding: "4px 10px", fontSize: 10, letterSpacing: "0.2em" }}
              onClick={(e) => {
                e.stopPropagation();
                handleRemove(pl.id);
              }}
              aria-label={`Remove ${pl.name}`}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <p
        style={{
          marginTop: 16,
          fontSize: 11,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          opacity: 0.75,
          lineHeight: 1.6,
        }}
      >
        Inspired by Dieter Rams - Braun Hi-Fi.
      </p>
    </div>
  );
}
