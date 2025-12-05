import { usePlayerStore } from "../../state/usePlayerStore";

interface Props {
  playlistLength: number;
}

export function TransportControls({ playlistLength }: Props) {
  const {
    isPlaying,
    togglePlayPause,
    nextTrack,
    prevTrack,
    shuffle,
    toggleShuffle,
    repeat,
    setRepeat,
  } = usePlayerStore();

  const cycleRepeat = () => {
    if (repeat === "off") setRepeat("all");
    else if (repeat === "all") setRepeat("one");
    else setRepeat("off");
  };

  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        marginBottom: 4,
      }}
    >
      <button
        className="braun-button"
        onClick={toggleShuffle}
        style={{ opacity: shuffle ? 1 : 0.5 }}
      >
        Shuffle
      </button>
      <button className="braun-button" onClick={() => prevTrack(playlistLength)}>
        ◀
      </button>
      <button
        className="braun-button braun-button--primary"
        onClick={togglePlayPause}
        style={{ minWidth: 60, justifyContent: "center" }}
      >
        {isPlaying ? "Pause" : "Play"}
      </button>
      <button className="braun-button" onClick={() => nextTrack(playlistLength)}>
        ▶
      </button>
      <button className="braun-button" onClick={cycleRepeat}>
        {repeat === "off" && "Repeat Off"}
        {repeat === "all" && "Repeat All"}
        {repeat === "one" && "Repeat 1"}
      </button>
    </div>
  );
}
