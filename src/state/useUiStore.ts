import { create } from "zustand";

interface UiState {
  pipActive: boolean;
  setPipActive: (pipActive: boolean) => void;
  togglePip: () => void;
}

export const useUiStore = create<UiState>((set) => ({
  pipActive: false,
  setPipActive: (pipActive) => set({ pipActive }),
  togglePip: () => set((state) => ({ pipActive: !state.pipActive })),
}));
