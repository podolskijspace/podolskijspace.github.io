import { useNotificationStore } from "~/stores/notificationStore";
import { fetchUpdateFeatureFlag } from "./fetchUpdateFeatureFlag";

const { addNotification } = useNotificationStore.getState();

export const updateFeatureFlag = async (key: string, enabled: boolean) => {
  try {
    await fetchUpdateFeatureFlag(key, enabled);
    addNotification({
      view: "success",
      message: `Feature flag ${enabled ? "enabled" : "disabled"}.`,
    });
  } catch (error) {
    if (error?.status === 401) return;
    addNotification({
      view: "error",
      message:
        error instanceof Error
          ? error.message
          : "Unable to update feature flag.",
    });
  }
};
