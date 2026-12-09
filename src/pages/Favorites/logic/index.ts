import { useState } from "react";
import { toggleFavorite } from "~/tasks/toggleFavorite/toggleFavorite";
import type { Movie } from "~/types/movie";
import { useFavoriteMovies } from "./useFavoriteMovies";

export const usePresenter = () => {
  const [page, setPage] = useState(0);
  const {
    data: { data = [], hasMore = false } = {},
    isLoading,
    isFetching,
    isError,
    refetch,
    queryKey,
  } = useFavoriteMovies(page);

  const onToggleFavorite = (movie: Movie, isChecked: boolean) =>
    toggleFavorite(movie, isChecked, queryKey);

  const onShowMore = () => {
    if (!hasMore || isFetching) return;
    setPage((value) => value + 1);
  };
  const onRetry = () => {
    refetch();
  };

  return {
    movies: data,
    hasMore,
    isPending: isLoading || isFetching,
    isError,
    onShowMore,
    onRetry,
    onToggleFavorite,
  };
};
