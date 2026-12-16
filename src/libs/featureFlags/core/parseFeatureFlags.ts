import type { FeatureFlag } from "~/types/featureFlag";

export const parseFeatureFlags = (data: string): FeatureFlag[] | null => {
  try {
    const parsed: unknown = JSON.parse(data);
    if (!Array.isArray(parsed)) return null;

    const isFeatureFlag = (value: unknown): value is FeatureFlag => {
      if (typeof value !== "object" || value === null) return false;
      const flag = value as Record<string, unknown>;
      return (
        typeof flag.key === "string" &&
        typeof flag.name === "string" &&
        typeof flag.description === "string" &&
        typeof flag.enabled === "boolean"
      );
    };

    return parsed.every(isFeatureFlag) ? parsed : null;
  } catch {
    return null;
  }
};
