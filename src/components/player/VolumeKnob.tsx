import { usePlayerStore } from "../../state/usePlayerStore";
import { useRef } from "react";

export function VolumeKnob() {
  const { volume, setVolume } = usePlayerStore();
  const debounceRef = useRef<number | null>(null);
  const knobRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef({ isDragging: false, startY: 0 });
  const angle = -135 + volume * 270;

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (debounceRef.current) {
      window.clearTimeout(debounceRef.current);
    }
    const delta = e.deltaY > 0 ? -0.05 : 0.05;
    const next = Math.min(1, Math.max(0, volume + delta));
    debounceRef.current = window.setTimeout(() => {
      setVolume(next);
      debounceRef.current = null;
    }, 50);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    dragRef.current.isDragging = true;
    dragRef.current.startY = e.clientY;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragRef.current.isDragging) return;
    const deltaY = dragRef.current.startY - e.clientY;
    const delta = deltaY * 0.01; // Increased sensitivity
    const next = Math.min(1, Math.max(0, volume + delta));
    setVolume(next);
    dragRef.current.startY = e.clientY;
  };

  const handleMouseUp = () => {
    dragRef.current.isDragging = false;
  };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em" }}>
        Volume
      </div>
      <div
        ref={knobRef}
        className="knob"
        style={{ transform: `rotate(${angle}deg)`, cursor: "grab", userSelect: "none" }}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        tabIndex={0}
      />
    </div>
  );
}
