import { api } from "~/libs/api/Api";
import type { User } from "~/types/user";

export const fetchCurrentUser = async (
  signal?: AbortSignal,
): Promise<User | null> => {
  const response = await api.request(`${import.meta.env.VITE_API_URL}auth/me`, {
    signal,
    handleUnauthorized: false,
  });
  if (response.status === 401) return null;
  if (!response.ok) throw new Error("Не удалось проверить сессию.");
  const data = await response.json();
  return data.user;
};
