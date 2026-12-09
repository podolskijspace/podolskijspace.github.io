import { useUserStore } from "~/stores/userStore";
import type { User } from "~/types/user";
import { fetchCurrentUser } from "./fetchCurrentUser";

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
    return null;
  }
};
