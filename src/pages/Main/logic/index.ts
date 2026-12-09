import type { Movie } from "~/types/movie";
import { toggleFavorite } from "~/tasks/toggleFavorite/toggleFavorite";
import { useShows } from "./useShows";
import { useShowFilters } from "./useShowFilters";

export const usePresenter = () => {
  const {
    search,
    debouncedSearch,
    genre,
    page,
    hasSearch,
    onSearch,
    onPickGenre,
    onShowMore,
  } = useShowFilters();
  const {
    data: { data = [], hasMore, genres = [] } = {},
    isError,
    isLoading,
    isFetching,
    refetch,
    queryKey,
  } = useShows({ search: debouncedSearch, page, genre });

  const onToggleFavorite = (movie: Movie, isChecked: boolean) =>
    toggleFavorite(movie, isChecked, queryKey);
  const handleRetry = () => {
    refetch();
  };
  const isPending =
    hasSearch && (search !== debouncedSearch || isLoading || isFetching);

  return {
    onToggleFavorite,
    hasMore,
    hasSearch,
    search,
    onSearch,
    data,
    genre,
    onPickGenre,
    genres,
    isError,
    isPending,
    handleRetry,
    onShowMore,
  };
};
