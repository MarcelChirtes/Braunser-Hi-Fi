import { Outlet } from "react-router-dom";
import { SidebarPlaylists } from "./SidebarPlaylists";
import { PlayerBar } from "../player/PlayerBar";

export function Shell() {
  return (
    <div className="app-shell">
      <aside className="app-shell__sidebar">
        <SidebarPlaylists />
      </aside>

      <main className="app-shell__main">
        <Outlet />
      </main>

      <footer className="app-shell__player">
        <PlayerBar />
      </footer>
    </div>
  );
}
