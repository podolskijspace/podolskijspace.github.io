import { create } from "zustand";

interface AuthPopoverStore {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

export const useAuthPopoverStore = create<AuthPopoverStore>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
}));
