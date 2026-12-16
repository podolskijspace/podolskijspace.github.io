import { parseFeatureFlags } from "./parseFeatureFlags";
import { eventData } from "./const";

const listeners = new Set<() => void>();
let source: EventSource | null = null;

export const subscribeFeatureFlags = (listener: () => void) => {
  listeners.add(listener);

  if (!source) {
    source = new EventSource(`${import.meta.env.VITE_API_URL}feature-flags/`, {
      withCredentials: true,
    });

    source.addEventListener("feature-flags", (event) => {
      const featureFlags = parseFeatureFlags(
        (event as MessageEvent<string>).data,
      );
      if (!featureFlags) return;

      eventData.featureFlags = featureFlags;
      listeners.forEach((notify) => notify());
    });
  }

  return () => {
    listeners.delete(listener);

    if (listeners.size === 0) {
      source?.close();
      source = null;
    }
  };
};
