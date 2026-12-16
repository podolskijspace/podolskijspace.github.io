import type { FeatureFlag } from "~/types/featureFlag";

interface EventData {
  featureFlags: FeatureFlag[];
}
export const eventData: EventData = {
  featureFlags: [],
};
