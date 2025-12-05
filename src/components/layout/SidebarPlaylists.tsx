import { useNavigate } from "react-router-dom";
import { usePlaylistsStore } from "../../state/usePlaylistsStore";

export function SidebarPlaylists() {
  const { playlists, createPlaylist, currentPlaylistId, setCurrentPlaylistId } =
    usePlaylistsStore((s) => ({
      playlists: s.playlists,
      createPlaylist: s.createPlaylist,
      currentPlaylistId: s.currentPlaylistId,
      setCurrentPlaylistId: s.setCurrentPlaylistId,
    }));
  const navigate = useNavigate();

  const handleCreate = () => {
    const id = createPlaylist("New Playlist");
    navigate(`/playlist/${id}`);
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
          Browser Radio
        </h1>
        <button className="braun-button braun-button--primary" onClick={handleCreate}>
          + Playlist
        </button>
      </div>
      <div style={{ flex: 1, overflowY: "auto" }}>
        {playlists.map((pl) => (
          <div
            key={pl.id}
            onClick={() => {
              setCurrentPlaylistId(pl.id);
              navigate(`/playlist/${pl.id}`);
            }}
            style={{
              padding: "8px 10px",
              marginBottom: 4,
              borderRadius: 999,
              fontSize: 12,
              cursor: "pointer",
              background:
                pl.id === currentPlaylistId ? "rgba(0,0,0,0.16)" : "transparent",
            }}
          >
            {pl.name}
          </div>
        ))}
      </div>
    </div>
  );
}
