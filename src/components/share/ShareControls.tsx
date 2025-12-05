import { useRef } from "react";
import type { Playlist } from "../../types/media";
import { exportPlaylistToJSON, downloadJSON } from "../../lib/playlistExport";
import { useImportPlaylist } from "./useImportPlaylist";
import { encodePlaylist } from "../../lib/shareEncoding";

interface Props {
  playlist: Playlist;
  readOnly?: boolean;
}

export function ShareControls({ playlist, readOnly }: Props) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const { importFromFile } = useImportPlaylist();

  const handleExport = () => {
    const json = exportPlaylistToJSON(playlist);
    downloadJSON(`${playlist.name || "playlist"}.json`, json);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await importFromFile(file);
    e.target.value = "";
  };

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/share/${encodeURIComponent(encodePlaylist(playlist))}`
      : "";

  const handleCopyShare = async () => {
    if (!shareUrl) return;
    try {
      await navigator.clipboard.writeText(shareUrl);
      alert("Share URL copied to clipboard.");
    } catch {
      alert(shareUrl);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        fontSize: 11,
      }}
      onDragOver={(e) => {
        e.preventDefault();
      }}
      onDrop={async (e) => {
        e.preventDefault();
        const file = e.dataTransfer.files?.[0];
        if (file && file.type === "application/json") {
          await importFromFile(file);
        }
      }}
    >
      {!readOnly && (
        <>
          <button className="braun-button" type="button" onClick={handleExport}>
            Export JSON
          </button>
          <button className="braun-button" type="button" onClick={handleImportClick}>
            Import JSON
          </button>
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: "none" }}
            accept="application/json"
            onChange={handleFileChange}
          />
        </>
      )}
      {shareUrl && (
        <button
          className="braun-button braun-button--primary"
          type="button"
          onClick={handleCopyShare}
        >
          Share Link
        </button>
      )}
    </div>
  );
}
