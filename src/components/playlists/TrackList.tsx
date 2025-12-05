import type { Playlist } from "../../types/media";
import { usePlayerStore } from "../../state/usePlayerStore";
import { usePlaylistsStore } from "../../state/usePlaylistsStore";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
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

export function TrackList({ playlist, readOnly }: Props) {
  const { currentTrackIndex, setCurrentTrackIndex, setIsPlaying } =
    usePlayerStore();
  const { removeTrack, reorderTracks } = usePlaylistsStore();

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 4 } }));

  const handleDragEnd = (event: DragEndEvent) => {
    if (readOnly) return;
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = playlist.tracks.findIndex((t) => t.id === active.id);
    const newIndex = playlist.tracks.findIndex((t) => t.id === over.id);
    if (oldIndex === -1 || newIndex === -1) return;

    reorderTracks(playlist.id, oldIndex, newIndex);
  };

  if (playlist.tracks.length === 0) {
    return (
      <div style={{ borderTop: "1px solid #d0d0d0", paddingTop: 8 }}>
        <p style={{ fontSize: 13, opacity: 0.8 }}>
          No tracks yet. Add one above.
        </p>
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
            {playlist.tracks.map((t, index) => (
              <SortableTrackRow
                key={t.id}
                id={t.id}
                index={index}
                track={t}
                active={index === currentTrackIndex}
                onClick={() => {
                  setCurrentTrackIndex(index);
                  setIsPlaying(true);
                }}
                onRemove={
                  readOnly
                    ? undefined
                    : () => {
                        removeTrack(playlist.id, t.id);
                      }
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
  active: boolean;
  onClick: () => void;
  onRemove?: () => void;
  draggable: boolean;
}

function SortableTrackRow({
  id,
  track,
  active,
  onClick,
  onRemove,
  draggable,
}: RowProps) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id,
  });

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
        gridTemplateColumns: "40px 1fr auto",
        alignItems: "center",
        gap: 12,
        padding: "6px 8px",
        borderRadius: 10,
        background: active ? "rgba(0,0,0,0.08)" : "transparent",
        fontSize: 13,
        cursor: "pointer",
      }}
      onClick={onClick}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 8,
          background: "#d0d0d0",
          backgroundImage: track.thumbnail ? `url(${track.thumbnail})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div>
        <div>{track.title}</div>
        <div style={{ fontSize: 11, opacity: 0.7 }}>{track.type}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {draggable && (
          <span
            {...attributes}
            {...listeners}
            style={{
              fontSize: 16,
              cursor: "grab",
              userSelect: "none",
              padding: "0 4px",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            ☰
          </span>
        )}
        {onRemove && (
          <button
            className="braun-button"
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
          >
            ✕
          </button>
        )}
      </div>
    </li>
  );
}
