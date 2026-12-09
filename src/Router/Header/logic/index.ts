import { useEffect } from "react";
import { useAuthPopoverStore } from "~/stores/authPopoverStore";
import { useUserStore } from "~/stores/userStore";
import { getCurrentUser, logout } from "./tasks";

export const usePresenter = () => {
  const user = useUserStore((state) => state.user);
  const handleLogin = useAuthPopoverStore((state) => state.open);

  useEffect(() => {
    const controller = new AbortController();
    getCurrentUser(controller.signal);
    return () => controller.abort();
  }, []);

  return { handleLogin, handleLogout: logout, user };
};
