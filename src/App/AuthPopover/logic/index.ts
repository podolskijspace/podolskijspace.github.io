import { useState } from "react";
import { useAuthPopoverStore } from "~/stores/authPopoverStore";
import { useNotificationStore } from "~/stores/notificationStore";
import { login } from "~/tasks";

export const usePresenter = () => {
  const isOpen = useAuthPopoverStore((state) => state.isOpen);
  const handleClose = useAuthPopoverStore((state) => state.close);
  const addNotification = useNotificationStore(
    (state) => state.addNotification,
  );
  const [loading, setLoading] = useState(false);

  const handleLogin = async (email: string) => {
    if (loading) return;
    setLoading(true);
    try {
      await login(email);
      handleClose();
    } catch (error) {
      addNotification({
        view: "error",
        message: error instanceof Error ? error.message : "Не удалось войти.",
      });
    } finally {
      setLoading(false);
    }
  };

  return { isOpen, handleClose, loading, handleLogin };
};
