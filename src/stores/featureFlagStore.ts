import { create } from "zustand";
import type { FeatureFlag } from "~/types/featureFlag";

interface FeatureFlagStore {
  flags: FeatureFlag[];
  setFlags: (flags: FeatureFlag[]) => void;
}

export const useFeatureFlagStore = create<FeatureFlagStore>((set) => ({
  flags: [],
  setFlags: (flags) => set({ flags }),
}));
