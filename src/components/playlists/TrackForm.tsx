import { FormEvent, useState } from "react";
import { detectTrackType } from "../../lib/mediaDetection";
import { fetchOEmbed } from "../../lib/oembed";
import { usePlaylistsStore } from "../../state/usePlaylistsStore";

interface Props {
  playlistId: string;
}

export function TrackForm({ playlistId }: Props) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const addTrack = usePlaylistsStore((s) => s.addTrack);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    const trimmed = url.trim();
    const type = detectTrackType(trimmed);
    const meta = await fetchOEmbed(type, trimmed);
    addTrack(playlistId, {
      url: trimmed,
      type,
      title: meta?.title || trimmed,
      thumbnail: meta?.thumbnail_url || "",
      duration: meta?.duration,
    });
    setUrl("");
    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", gap: 8, marginBottom: 16 }}
    >
      <input
        type="url"
        placeholder="Paste media URL (YouTube, Spotify, SoundCloud...)"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{
          flex: 1,
          borderRadius: 999,
          border: "1px solid #c0c0c0",
          padding: "6px 12px",
          fontSize: 13,
          background: "#fdfdfd",
        }}
        required
      />
      <button
        className="braun-button braun-button--primary"
        type="submit"
        disabled={loading}
      >
        {loading ? "Adding..." : "Add"}
      </button>
    </form>
  );
}
