import { useEffect, type MouseEvent } from "react";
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

  const handleFavoritesClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (user) return;
    event.preventDefault();
    // TODO: Продолжать переход после входа; при закрытии окна отменять.
    handleLogin();
  };

  return { handleLogin, handleLogout: logout, handleFavoritesClick, user };
};
