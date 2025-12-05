import { Playlist } from "../../types/media";
import { usePlayerStore } from "../../state/usePlayerStore";
import { usePlaylistsStore } from "../../state/usePlaylistsStore";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";

import { CSS } from "@dnd-kit/utilities";

interface Props {
  playlist: Playlist;
  readOnly?: boolean;
}

export function TrackList({ playlist, readOnly = false }: Props) {
  const { currentTrackIndex, setCurrentTrackIndex, setIsPlaying } =
    usePlayerStore();

  const { removeTrack, reorderTracks } = usePlaylistsStore();

  // Sensors allow mouse/touch dragging
  const sensors = useSensors(useSensor(PointerSensor));

  // Triggered when drag ends
  const handleDragEnd = (event: DragEndEvent) => {
    if (readOnly) return;

    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = playlist.tracks.findIndex((t) => t.id === active.id);
    const newIndex = playlist.tracks.findIndex((t) => t.id === over.id);

    if (oldIndex === -1 || newIndex === -1) return;

    reorderTracks(playlist.id, oldIndex, newIndex);
  };

  // When playlist is empty
  if (playlist.tracks.length === 0) {
    return (
      <div style={{ borderTop: "1px solid #d0d0d0", paddingTop: 8 }}>
        <p style={{ fontSize: 13, opacity: 0.8 }}>No tracks added yet.</p>
      </div>
    );
  }

  return (
    <div style={{ borderTop: "1px solid #d0d0d0", paddingTop: 8 }}>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={playlist.tracks.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            {playlist.tracks.map((track, index) => (
              <SortableRow
                key={track.id}
                id={track.id}
                index={index}
                track={track}
                isActive={index === currentTrackIndex}
                onClick={() => {
                  setCurrentTrackIndex(index);
                  setIsPlaying(true);
                }}
                onRemove={
                  readOnly
                    ? undefined
                    : () => removeTrack(playlist.id, track.id)
                }
                draggable={!readOnly}
              />
            ))}
          </ul>
        </SortableContext>
      </DndContext>
    </div>
  );
}

interface RowProps {
  id: string;
  index: number;
  track: Playlist["tracks"][number];
  isActive: boolean;
  onClick: () => void;
  onRemove?: () => void;
  draggable: boolean;
}

function SortableRow({
  id,
  track,
  isActive,
  onClick,
  onRemove,
  draggable,
}: RowProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      style={{
        ...style,
        display: "grid",
        gridTemplateColumns: "44px 1fr auto",
        alignItems: "center",
        padding: "8px 10px",
        marginBottom: 4,
        borderRadius: 12,
        background: isActive ? "rgba(0,0,0,0.08)" : "transparent",
        cursor: "pointer",
      }}
      onClick={onClick}
    >
      {/* Thumbnail */}
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 10,
          background: track.thumbnail
            ? `#d0d0d0 url(${track.thumbnail}) center/cover no-repeat`
            : '#d0d0d0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 24,
          color: '#888',
        }}
      >
        {!track.thumbnail && <span role="img" aria-label="music">🎵</span>}
      </div>

      {/* Labels */}
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 14 }}>{track.title}</span>
        <span style={{ fontSize: 11, opacity: 0.6 }}>{track.artist || track.type}</span>
      </div>

      {/* Drag handle + delete */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        {draggable && (
          <span
            {...attributes}
            {...listeners}
            style={{
              fontSize: 18,
              cursor: "grab",
              padding: "0 4px",
              userSelect: "none",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            ☰
          </span>
        )}

        {onRemove && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            style={{
              border: "none",
              background: "transparent",
              fontSize: 16,
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        )}
      </div>
    </li>
  );
}
