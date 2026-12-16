import { useState } from "react";
import { useUserStore } from "~/stores/userStore";
import { checkIsAdmin } from "~/tasks/checkIsAdmin";
import { useFeatureFlags } from "~/libs/featureFlags";
import { updateFeatureFlag } from "./tasks/updateFeatureFlag/updateFeatureFlag";

export const usePresenter = () => {
  const email = useUserStore((state) => state.user?.email);
  const flags = useFeatureFlags();
  const [loading, setLoading] = useState(false);

  const onToggleFlag = (key: string, enabled: boolean) => async () => {
    if (loading) return;
    setLoading(true);
    await updateFeatureFlag(key, enabled);
    setLoading(false);
  };

  return {
    isAdmin: checkIsAdmin(email),
    flags,
    loading,
    onToggleFlag,
  };
};
