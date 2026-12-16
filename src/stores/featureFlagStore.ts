import { create } from "zustand";
import type { FeatureFlag } from "~/types/featureFlag";

interface FeatureFlagStore {
  flags: FeatureFlag[];
  toggleFlag: (key: string) => void;
}

const fakeFeatureFlags: FeatureFlag[] = [
  {
    key: "new-homepage",
    name: "New homepage",
    description: "Updated homepage experience.",
    enabled: false,
  },
  {
    key: "movie-recommendations",
    name: "Movie recommendations",
    description: "Personalized recommendations based on favorites.",
    enabled: true,
  },
  {
    key: "movie-reviews",
    name: "Movie reviews",
    description: "Show the user reviews section.",
    enabled: false,
  },
];

export const useFeatureFlagStore = create<FeatureFlagStore>((set) => ({
  flags: fakeFeatureFlags,
  toggleFlag: (key) =>
    set((state) => ({
      flags: state.flags.map((flag) =>
        flag.key === key ? { ...flag, enabled: !flag.enabled } : flag,
      ),
    })),
}));
