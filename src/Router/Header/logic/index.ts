import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useAuthPopoverStore } from "~/stores/authPopoverStore";
import { useUserStore } from "~/stores/userStore";
import { resetSessionQueries } from "~/tasks/resetSessionQueries";
import { logout } from "./tasks/logout/logout";

export const usePresenter = () => {
  const navigate = useNavigate();
  const user = useUserStore((state) => state.user);
  const handleLogin = useAuthPopoverStore((state) => state.open);

  const handleLogout = async () => {
    if (!(await logout())) return;
    // Завершаем переход до сброса кэша, чтобы не перезапрашивать избранное гостем.
    flushSync(() => navigate("/", { replace: true }));
    await resetSessionQueries();
  };

  const handleFavoritesClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (user) return;
    event.preventDefault();
    // TODO: Продолжать переход после входа; при закрытии окна отменять.
    handleLogin();
  };

  return { handleLogin, handleLogout, handleFavoritesClick, user };
};
