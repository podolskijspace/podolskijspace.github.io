import { useUserStore } from "~/stores/userStore";
import { useNotificationStore } from "~/stores/notificationStore";
import { fetchLogout } from "./fetchLogout";

const { addNotification } = useNotificationStore.getState();

export const logout = async (): Promise<boolean> => {
  try {
    await fetchLogout();
    useUserStore.getState().setUser(null);
    return true;
  } catch {
    addNotification({
      view: "error",
      message: "Не удалось выйти. Попробуйте ещё раз.",
    });
    return false;
  }
};
