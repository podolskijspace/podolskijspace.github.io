import { useEffect, useState } from "react";
import { getCurrentUser } from "./tasks/getCurrentUser/getCurrentUser";

export const usePresenter = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    getCurrentUser(controller.signal).then(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, []);

  return { loading };
};
