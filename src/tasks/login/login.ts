import type { User } from "~/types/user";
import { useUserStore } from "~/stores/userStore";
import { resetSessionQueries } from "../resetSessionQueries";
import { fetchLogin } from "./fetchLogin";

export const login = async (email: string): Promise<User> => {
  const user = await fetchLogin(email);
  useUserStore.getState().setUser(user);
  await resetSessionQueries();
  return user;
};
