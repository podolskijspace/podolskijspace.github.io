import { api } from "~/libs/api/Api";

export const fetchUpdateFeatureFlag = async (
  key: string,
  enabled: boolean,
) => {
  const response = await api.request(
    `${import.meta.env.VITE_API_URL}feature-flags/${key}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ enabled }),
    },
  );
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.error || "Unable to update feature flag.");
  }
};
