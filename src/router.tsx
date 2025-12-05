import { Routes, Route } from "react-router-dom";
import { Shell } from "./components/layout/Shell";
import { PlaylistList } from "./components/playlists/PlaylistList";
import { PlaylistEditor } from "./components/playlists/PlaylistEditor";
import { ShareView } from "./components/share/ShareView";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<PlaylistList />} />
        <Route path="playlist/:id" element={<PlaylistEditor />} />
        <Route path="share/:encoded" element={<ShareView />} />
      </Route>
    </Routes>
  );
}
