export const fetchLogout = async (): Promise<void> => {
  const response = await fetch(`${import.meta.env.VITE_API_URL}auth/logout`, {
    method: "POST",
    credentials: "include",
  });
  if (!response.ok) throw new Error("Не удалось выйти. Попробуйте ещё раз.");
};
