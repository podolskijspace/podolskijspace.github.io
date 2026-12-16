import { useState } from "react";
import { useFeatureFlagStore } from "~/stores/featureFlagStore";
import { useUserStore } from "~/stores/userStore";
import { checkIsAdmin } from "~/tasks/checkIsAdmin";
import { updateFeatureFlag } from "./tasks/updateFeatureFlag/updateFeatureFlag";

export const usePresenter = () => {
  const email = useUserStore((state) => state.user?.email);
  const flags = useFeatureFlagStore((state) => state.flags);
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
