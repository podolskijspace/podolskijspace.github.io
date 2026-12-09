import { useUserStore } from "~/stores/userStore";
import { useNotificationStore } from "~/stores/notificationStore";
import type { User } from "~/types/user";
import { fetchCurrentUser } from "./fetchCurrentUser";

const { addNotification } = useNotificationStore.getState();

export const getCurrentUser = async (
  signal: AbortSignal,
): Promise<User | null> => {
  try {
    const user = await fetchCurrentUser(signal);
    if (user) {
      useUserStore.getState().setUser(user);
    }
    return user;
  } catch {
    addNotification({
      view: "error",
      message:
        "Не удалось получить данные об авторизации. Попробуйте войти снова.",
    });
    return null;
  }
};
