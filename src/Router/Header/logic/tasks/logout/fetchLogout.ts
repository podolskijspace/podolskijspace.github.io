import { api } from "~/libs/api/Api";

export const fetchLogout = async (): Promise<void> => {
  const response = await api.request(
    `${import.meta.env.VITE_API_URL}auth/logout`,
    {
      method: "POST",
      handleUnauthorized: false,
    },
  );
  if (!response.ok) throw new Error("Не удалось выйти. Попробуйте ещё раз.");
};
