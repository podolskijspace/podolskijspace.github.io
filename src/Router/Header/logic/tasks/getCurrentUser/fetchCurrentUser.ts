import type { User } from "~/types/user";

export const fetchCurrentUser = async (
  signal?: AbortSignal,
): Promise<User | null> => {
  const response = await fetch(`${import.meta.env.VITE_API_URL}auth/me`, {
    credentials: "include",
    signal,
  });
  if (response.status === 401) return null;
  if (!response.ok) throw new Error("Не удалось проверить сессию.");
  const data = await response.json();
  return data.user;
};
