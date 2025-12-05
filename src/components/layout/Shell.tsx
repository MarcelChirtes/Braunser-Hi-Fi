import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Outlet } from "react-router-dom";
import { SidebarPlaylists } from "./SidebarPlaylists";
import { PlayerBar } from "../player/PlayerBar";
import { useUiStore } from "../../state/useUiStore";

function PlayerPiPWindow({
  children,
  onClose,
}: {
  children: React.ReactNode;
  onClose: () => void;
}) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const pipWindowRef = useRef<Window | null>(null);

  useEffect(() => {
    const pipWindow = window.open(
      "",
      "braunser-hi-fi-pip",
      "width=420,height=300,top=40,left=40"
    );
    if (!pipWindow) {
      onClose();
      return;
    }
    pipWindowRef.current = pipWindow;
    pipWindow.document.title = "Braunser Hi-Fi – Player";
    pipWindow.document.body.style.margin = "0";
    pipWindow.document.body.style.background = "transparent";
    pipWindow.document.body.style.fontFamily = "inherit";

    const headNodes = document.querySelectorAll("link[rel='stylesheet'], style");
    headNodes.forEach((node) => {
      pipWindow.document.head.appendChild(node.cloneNode(true));
    });

    const root = pipWindow.document.createElement("div");
    root.style.padding = "16px";
    root.style.background = "transparent";
    pipWindow.document.body.appendChild(root);
    setContainer(root);

    const handleClose = () => {
      onClose();
    };
    pipWindow.addEventListener("beforeunload", handleClose);

    return () => {
      pipWindow.removeEventListener("beforeunload", handleClose);
      pipWindow.close();
    };
  }, [onClose]);

  if (!container) return null;
  return createPortal(children, container);
}

export function Shell() {
  const [playerOnly, setPlayerOnly] = useState(false);
  const pipActive = useUiStore((s) => s.pipActive);
  const handlePipClose = useCallback(() => useUiStore.getState().setPipActive(false), []);
  const setPipActive = useUiStore((s) => s.setPipActive);

  useEffect(() => {
    const handler = () => {
      const hidden = document.hidden;
      setPlayerOnly(hidden);
      if (hidden && !useUiStore.getState().pipActive) {
        setPipActive(true);
      }
    };
    document.addEventListener("visibilitychange", handler);
    handler();
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);

  return (
    <div className={`app-shell ${playerOnly ? "app-shell--player-only" : ""}`}>
      <aside
        className={`app-shell__sidebar stacked-panel ${playerOnly ? "app-shell__hidden" : ""}`}
      >
        <SidebarPlaylists />
      </aside>

      <main className={`app-shell__main stacked-panel ${playerOnly ? "app-shell__hidden" : ""}`}>
        <Outlet />
      </main>

      <footer
        className={`app-shell__player stacked-panel stacked-panel--low ${
          playerOnly ? "app-shell__player--solo" : ""
        }`}
      >
        <PlayerBar compact={playerOnly} />
      </footer>

      {pipActive && (
        <PlayerPiPWindow onClose={handlePipClose}>
          <div className="player-pip-window stacked-panel stacked-panel--low app-shell__player--solo">
            <PlayerBar compact />
          </div>
        </PlayerPiPWindow>
      )}
    </div>
  );
}
