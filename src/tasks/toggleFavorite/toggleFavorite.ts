import type { QueryKey } from "@tanstack/react-query";
import type { Movie } from "~/types/movie";
import { useUserStore } from "~/stores/userStore";
import { useAuthPopoverStore } from "~/stores/authPopoverStore";
import { useNotificationStore } from "~/stores/notificationStore";
import { queryClient } from "~/stores/queryStore";
import { toggleFetchFavorite } from "./toggleFetchFavorite";
import { applyOptimisticUpdate } from "./applyOptimisticUpdate";

const { addNotification } = useNotificationStore.getState();
const { open } = useAuthPopoverStore.getState();
const pendingMovies = new Set<number>();

export const toggleFavorite = async (
  movie: Movie,
  isChecked: boolean,
  queryKey: QueryKey,
): Promise<void> => {
  if (!useUserStore.getState().user) {
    // TODO: Запоминать действие и повторять после входа; при закрытии окна отменять.
    open();
    return;
  }
  if (pendingMovies.has(movie.show.id)) return;

  pendingMovies.add(movie.show.id);
  let rollback: (() => void) | undefined;
  try {
    rollback = await applyOptimisticUpdate(queryKey, isChecked, movie.show.id);
    await toggleFetchFavorite(movie, isChecked);
    await Promise.all(
      ["shows", "favorites"].map((key) =>
        queryClient.invalidateQueries({ queryKey: [key], refetchType: "none" }),
      ),
    );
    addNotification({
      view: "success",
      message: isChecked
        ? `«${movie.show.name}» удалён из избранного.`
        : `«${movie.show.name}» добавлен в избранное.`,
    });
  } catch (error) {
    if (error?.status === 401) return;
    rollback?.();
    addNotification({
      view: "error",
      message: "Не удалось изменить избранное. Попробуйте ещё раз.",
    });
  } finally {
    pendingMovies.delete(movie.show.id);
  }
};
