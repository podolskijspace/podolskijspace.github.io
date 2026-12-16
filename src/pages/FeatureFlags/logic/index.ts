import { useFeatureFlagStore } from "~/stores/featureFlagStore";
import { useUserStore } from "~/stores/userStore";
import { checkIsAdmin } from "~/tasks/checkIsAdmin";

export const usePresenter = () => {
  const email = useUserStore((state) => state.user?.email);
  const flags = useFeatureFlagStore((state) => state.flags);
  const toggleFlag = useFeatureFlagStore((state) => state.toggleFlag);

  const onToggleFlag = (key: string) => () => toggleFlag(key);

  return {
    isAdmin: checkIsAdmin(email),
    flags,
    onToggleFlag,
  };
};
