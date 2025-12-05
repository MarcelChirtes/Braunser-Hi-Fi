import { useEffect } from "react";
import { AppRouter } from "./router";
import { usePlaylistsStore } from "./state/usePlaylistsStore";
import { ErrorBoundary } from "./ErrorBoundary";

export function App() {
  useEffect(() => {
    usePlaylistsStore.getState().initFromStorage();
  }, []);

  return (
    <ErrorBoundary>
      <AppRouter />
    </ErrorBoundary>
  );
}
