import type { QueryKey } from "@tanstack/react-query";
import { queryClient } from "~/stores/queryStore";
import type { Movie } from "~/types/movie";

interface MoviesData {
  data: Movie[];
}

export const applyOptimisticUpdate = async (
  queryKey: QueryKey,
  isChecked: boolean,
  id: number,
) => {
  await queryClient.cancelQueries({ queryKey, exact: true });
  const previous = queryClient.getQueryData<MoviesData>(queryKey);
  const previousMovie = previous?.data.find((item) => item.show.id === id);

  queryClient.setQueryData<MoviesData>(queryKey, (current) => {
    if (!current) return current;
    return {
      ...current,
      data: current.data.map((item) =>
        item.show.id === id
          ? { ...item, show: { ...item.show, isFavorite: !isChecked } }
          : item,
      ),
    };
  });

  return () => {
    if (!previousMovie) return;
    queryClient.setQueryData<MoviesData>(queryKey, (current) => {
      if (!current) return current;
      return {
        ...current,
        data: current.data.map((item) =>
          item.show.id === id ? previousMovie : item,
        ),
      };
    });
  };
};
