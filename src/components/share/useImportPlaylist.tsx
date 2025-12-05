import { useNavigate } from "react-router-dom";
import { usePlaylistsStore } from "../../state/usePlaylistsStore";
import type { Track } from "../../types/media";

interface ImportedPlaylist {
  name: string;
  tracks: Track[];
}

export function useImportPlaylist() {
  const navigate = useNavigate();
  const { createPlaylist, addTrack } = usePlaylistsStore();

  async function importFromFile(file: File) {
    const text = await file.text();
    let data: ImportedPlaylist;

    try {
      data = JSON.parse(text);
    } catch {
      alert("Invalid JSON file.");
      return;
    }

    if (!data.name || !Array.isArray(data.tracks)) {
      alert("Invalid playlist JSON shape.");
      return;
    }

    const newId = createPlaylist(data.name);
    data.tracks.forEach((t) => {
      if (!t.url || !t.title || !t.type) return;
      addTrack(newId, {
        url: t.url,
        type: t.type,
        title: t.title,
        thumbnail: t.thumbnail || "",
        duration: t.duration,
        startSeconds: t.startSeconds,
        endSeconds: t.endSeconds,
      });
    });

    navigate(`/playlist/${newId}`, { replace: true });
  }

  return { importFromFile };
}
