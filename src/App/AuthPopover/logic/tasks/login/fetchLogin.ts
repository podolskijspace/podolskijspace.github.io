import { api } from "~/libs/api/Api.ts";
import type { User } from "~/types/user.ts";

export const fetchLogin = async (email: string): Promise<User> => {
  const response = await api.request(
    `${import.meta.env.VITE_API_URL}auth/login`,
    {
      method: "POST",
      handleUnauthorized: false,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: email.trim() }),
    },
  );
  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(data?.error || "Не удалось войти. Попробуйте ещё раз.");
  }
  const data = await response.json();
  return data.user;
};
