import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import QRCode from "qrcode";
import { decodePlaylist } from "../../lib/shareEncoding";
import { usePlayerStore } from "../../state/usePlayerStore";
import { MediaFrame } from "../embed/MediaFrame";
import type { Track } from "../../types/media";

interface SharedPlaylist {
  name: string;
  tracks: Track[];
}

export function ShareView() {
  const { encoded } = useParams<{ encoded: string }>();
  const [playlist, setPlaylist] = useState<SharedPlaylist | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);

  const {
    currentTrackIndex,
    setCurrentTrackIndex,
    isPlaying,
    setIsPlaying,
    volume,
    setCurrentTime,
    setDuration,
    crossfadeSeconds,
    nextTrack,
  } = usePlayerStore();

  useEffect(() => {
    if (!encoded) return;
    const decoded = decodePlaylist(encoded);
    if (!decoded) return;

    const pl: SharedPlaylist = {
      name: decoded.name,
      tracks: decoded.tracks as Track[],
    };

    setPlaylist(pl);

    const url = `${window.location.origin}/share/${encoded}`;
    QRCode.toDataURL(url)
      .then(setQrDataUrl)
      .catch(console.error);
  }, [encoded]);

  if (!playlist) {
    return <div className="braun-card">Invalid or missing shared playlist.</div>;
  }

  const track = playlist.tracks[currentTrackIndex];
  const playlistLength = playlist.tracks.length;

  return (
    <div className="braun-card">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 16,
          marginBottom: 16,
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              textTransform: "uppercase",
              letterSpacing: "0.18em",
            }}
          >
            Shared Playlist
          </div>
          <h2 style={{ margin: 0 }}>{playlist.name}</h2>
          <div style={{ fontSize: 12, opacity: 0.7 }}>
            {playlist.tracks.length} tracks • read only
          </div>
        </div>
        {qrDataUrl && (
          <div style={{ textAlign: "center", fontSize: 11 }}>
            <img
              src={qrDataUrl}
              alt="QR code for playlist"
              style={{ width: 120, height: 120, borderRadius: 12 }}
            />
            <div style={{ marginTop: 4 }}>Scan to open</div>
          </div>
        )}
      </div>

      {track ? (
        <div style={{ marginBottom: 16 }}>
          <MediaFrame
            url={track.url}
            playing={isPlaying}
            volume={volume}
            onAPI={() => {}}
            onDuration={(d) => setDuration(d)}
            onProgress={(t) => {
              setCurrentTime(t);
              const dur = track.duration ?? 0;
              if (dur > 0 && crossfadeSeconds > 0 && dur - t <= crossfadeSeconds) {
                nextTrack(playlistLength);
              }
            }}
            onEnd={() => nextTrack(playlistLength)}
          />
        </div>
      ) : (
        <p style={{ fontSize: 13, opacity: 0.8 }}>No track selected.</p>
      )}

      <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
        {playlist.tracks.map((t, index) => (
          <li
            key={t.id || index}
            onClick={() => {
              setCurrentTrackIndex(index);
              setIsPlaying(true);
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 8px",
              borderRadius: 8,
              background:
                index === currentTrackIndex ? "rgba(0,0,0,0.08)" : "transparent",
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background: "#d0d0d0",
                backgroundImage: t.thumbnail ? `url(${t.thumbnail})` : undefined,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <div>
              <div>{t.title}</div>
              <div style={{ fontSize: 11, opacity: 0.7 }}>{t.type}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
