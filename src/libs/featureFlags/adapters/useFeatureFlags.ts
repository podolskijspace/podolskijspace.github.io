import { useSyncExternalStore } from "react";
import { subscribeFeatureFlags } from "../core/subscribeFeatureFlags";
import { getFeatureFlags } from "../core/getFeatureFlags";

export const useFeatureFlags = () => {
  return useSyncExternalStore(subscribeFeatureFlags, getFeatureFlags);
};
