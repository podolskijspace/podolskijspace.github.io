import type { Movie } from "~/types/movie";
import { toggleFavorite } from "~/tasks";

export const useFavorites = (queryKey: Array<string | object>) => {
  const onToggleFavorite = (movie: Movie, isChecked: boolean) =>
    toggleFavorite(movie, isChecked, queryKey);

  return { onToggleFavorite };
};
