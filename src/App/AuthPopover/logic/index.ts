import { useState } from "react";
import { useAuthPopoverStore } from "~/stores/authPopoverStore";
import { login } from "./tasks/login/login";

export const usePresenter = () => {
  const isOpen = useAuthPopoverStore((state) => state.isOpen);
  const handleClose = useAuthPopoverStore((state) => state.close);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (email: string) => {
    if (loading) return;
    setLoading(true);
    const user = await login(email);
    setLoading(false);
    if (user) handleClose();
  };

  return { isOpen, handleClose, loading, handleLogin };
};
