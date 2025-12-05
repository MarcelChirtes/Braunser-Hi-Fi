import { useEffect } from "react";
import { AppRouter } from "./router";
import { usePlaylistsStore } from "./state/usePlaylistsStore";

export function App() {
  const initFromStorage = usePlaylistsStore((s) => s.initFromStorage);

  useEffect(() => {
    initFromStorage();
  }, [initFromStorage]);

  return <AppRouter />;
}
