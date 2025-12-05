import { usePlayerStore } from "../../state/usePlayerStore";

export function VolumeKnob() {
  const { volume, setVolume } = usePlayerStore();
  const angle = -135 + volume * 270;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em" }}>
        Volume
      </div>
      <div
        className="knob"
        style={{ transform: `rotate(${angle}deg)` }}
        onWheel={(e) => {
          const delta = e.deltaY > 0 ? -0.05 : 0.05;
          const next = Math.min(1, Math.max(0, volume + delta));
          setVolume(next);
        }}
      />
    </div>
  );
}
