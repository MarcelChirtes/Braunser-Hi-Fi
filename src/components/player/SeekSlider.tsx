import type { ChangeEvent } from "react";
import { usePlayerStore } from "../../state/usePlayerStore";

export function SeekSlider() {
  const { currentTime, duration, requestSeek } = usePlayerStore();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    if (!isNaN(val)) {
      requestSeek(val);
    }
  };

  if (!duration || duration <= 0) {
    return (
      <input
        type="range"
        min={0}
        max={100}
        value={0}
        className="braun-slider"
        disabled
        aria-label="Seek"
      />
    );
  }

  return (
    <input
      type="range"
      min={0}
      max={duration}
      value={currentTime ?? 0}
      onChange={handleChange}
      className="braun-slider"
      aria-label="Seek"
    />
  );
}
