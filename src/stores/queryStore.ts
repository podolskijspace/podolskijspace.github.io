import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    mutations: { retry: false },
    queries: {
      refetchOnWindowFocus: false,
      retry: (count, error: Error & { status?: number }) =>
        error.status !== 401 && count < 3,
    },
  },
});
