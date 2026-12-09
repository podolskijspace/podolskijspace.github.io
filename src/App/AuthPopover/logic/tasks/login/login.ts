import type { User } from "~/types/user";
import { useUserStore } from "~/stores/userStore";
import { resetSessionQueries } from "~/tasks/resetSessionQueries";
import { useNotificationStore } from "~/stores/notificationStore";
import { fetchLogin } from "./fetchLogin";

const { addNotification } = useNotificationStore.getState();
export const login = async (email: string): Promise<User | null> => {
  try {
    const user = await fetchLogin(email);
    useUserStore.getState().setUser(user);
    await resetSessionQueries();
    return user;
  } catch (error) {
    addNotification({
      view: "error",
      message: error instanceof Error ? error.message : "Не удалось войти.",
    });
    return null;
  }
};
