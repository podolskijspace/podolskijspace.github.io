import { useUserStore } from "~/stores/userStore";
import { useNotificationStore } from "~/stores/notificationStore";
import { resetSessionQueries } from "~/tasks";
import { fetchLogout } from "./fetchLogout";

const { addNotification } = useNotificationStore.getState();

export const logout = async (): Promise<void> => {
  try {
    await fetchLogout();
    useUserStore.getState().setUser(null);
    await resetSessionQueries();
    // TODO: переход на базовую страницу и сброс поиска, жанра и страницы
  } catch {
    addNotification({
      view: "error",
      message: "Не удалось выйти. Попробуйте ещё раз.",
    });
  }
};
