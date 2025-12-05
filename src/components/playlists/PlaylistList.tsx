import { useNavigate } from "react-router-dom";
import { usePlaylistsStore } from "../../state/usePlaylistsStore";

export function PlaylistList() {
  const { playlists } = usePlaylistsStore();
  const navigate = useNavigate();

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
              padding: "8px 10px",
              borderRadius: 10,
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              fontSize: 14,
            }}
            onClick={() => navigate(`/playlist/${pl.id}`)}
          >
            <span>{pl.name}</span>
            <span style={{ fontSize: 11, opacity: 0.7 }}>
              {pl.tracks.length} tracks
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
