import { useNavigate } from "react-router-dom";
import { usePlayerStore } from "../../state/usePlayerStore";
import { usePlaylistsStore } from "../../state/usePlaylistsStore";
import type { Playlist } from "../../types/media";
import { SeekSlider } from "./SeekSlider";

export function TransportControls() {
  const {
    currentTrackIndex,
    isPlaying,
    togglePlayPause,
    nextTrack,
    prevTrack,
    shuffle,
    toggleShuffle,
    repeat,
    setRepeat,
    setCurrentTrackIndex,
    setIsPlaying,
  } = usePlayerStore();
  const playlists = usePlaylistsStore((s) => s.playlists);
  const currentPlaylistId = usePlaylistsStore((s) => s.currentPlaylistId);
  const setCurrentPlaylistId = usePlaylistsStore((s) => s.setCurrentPlaylistId);
  const navigate = useNavigate();
  const currentPlaylist = playlists.find((p) => p.id === currentPlaylistId);
  const selectedTrack = currentPlaylist?.tracks[currentTrackIndex];
  const hasAnyTracks = playlists.some((p) => p.tracks.length > 0);

  const cycleRepeat = () => {
    if (repeat === "off") setRepeat("all");
    else if (repeat === "all") setRepeat("one");
    else setRepeat("off");
  };

  const ensureActivePlaylist = (): { playlist: Playlist; initialized: boolean } | null => {
    if (playlists.length === 0) return null;
    if (currentPlaylist && currentPlaylist.tracks.length > 0) {
      navigate(`/playlist/${currentPlaylist.id}`, { replace: true });
      return { playlist: currentPlaylist, initialized: false };
    }

    const fallback = playlists.find((p) => p.tracks.length > 0);
    if (!fallback) return null;

    if (fallback.id !== currentPlaylistId) {
      setCurrentPlaylistId(fallback.id);
      navigate(`/playlist/${fallback.id}`, { replace: true });
    }
    setCurrentTrackIndex(0);
    return { playlist: fallback, initialized: true };
  };

  const handlePlayClick = () => {
    const result = ensureActivePlaylist();
    if (!result) return;
    const { initialized, playlist } = result;
    if (playlist.tracks.length === 0) return;
    if (initialized && !isPlaying) {
      setIsPlaying(true);
      return;
    }
    togglePlayPause();
  };

  const handleNextClick = () => {
    const result = ensureActivePlaylist();
    if (!result) return;
    const { playlist, initialized } = result;
    const length = playlist.tracks.length;
    if (length === 0) return;
    if (initialized) {
      if (isPlaying) setIsPlaying(true);
      return;
    }
    nextTrack(length);
  };

  const handlePrevClick = () => {
    const result = ensureActivePlaylist();
    if (!result) return;
    const { playlist, initialized } = result;
    const length = playlist.tracks.length;
    if (length === 0) return;
    if (initialized) {
      if (isPlaying) setIsPlaying(true);
      return;
    }
    prevTrack(length);
  };

  return (
    <div className="player-transport">
      <div className="player-transport__slider">
        <SeekSlider />
      </div>
      <div className="player-transport__buttons">
        <button
          className={`player-transport__button ${shuffle ? "is-active" : ""}`}
          onClick={toggleShuffle}
          aria-label="Toggle shuffle"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M4 7h2.5c2 0 3.5 1.5 5.5 4s3.5 4 5.5 4H20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M16 7h4v4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M4 17h2.5c1.2 0 2.1-.7 3.6-2.3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M16 17h4v-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          className="player-transport__button"
          onClick={handlePrevClick}
          aria-label="Previous track"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M10 6l-6 6 6 6V6zM14 6v12" fill="currentColor" />
          </svg>
        </button>
        <button
          className="player-transport__button player-transport__button--primary"
          onClick={handlePlayClick}
          aria-label={isPlaying ? "Pause" : "Play"}
          disabled={!hasAnyTracks}
        >
          {isPlaying ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="6" y="5" width="4" height="14" fill="currentColor" />
              <rect x="14" y="5" width="4" height="14" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 5l12 7-12 7V5z" fill="currentColor" />
            </svg>
          )}
        </button>
        <button
          className="player-transport__button"
          onClick={handleNextClick}
          aria-label="Next track"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 6l6 6-6 6V6zM10 18V6" fill="currentColor" />
          </svg>
        </button>
        <button
          className={`player-transport__button ${repeat !== "off" ? "is-active" : ""}`}
          onClick={cycleRepeat}
          aria-label="Toggle repeat"
        >
          {repeat === "one" ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M7 7h10l2 2M17 17H7l-2-2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M12 10v6" stroke="currentColor" strokeWidth="2" />
              <path d="M10 12h4" stroke="currentColor" strokeWidth="2" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M7 7h10l2 2M17 17H7l-2-2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
