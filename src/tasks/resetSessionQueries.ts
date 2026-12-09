import { queryClient } from "~/stores/queryStore";

const sessionQueryKeys = [["shows"], ["favorites"]];

export const resetSessionQueries = async () => {
  await Promise.all(
    sessionQueryKeys.map((queryKey) => queryClient.cancelQueries({ queryKey })),
  );
  await Promise.all(
    sessionQueryKeys.map((queryKey) => queryClient.resetQueries({ queryKey })),
  );
};
