import { type SyntheticEvent, useMemo } from "react";
import { useFeatureFlags } from "~/libs/featureFlags";
import type { Movie } from "~/types/movie";

interface Props {
  movie: Movie;
  onToggleFavorite: (movie: Movie, isChecked: boolean) => void;
}
export const usePresenter = ({ movie, onToggleFavorite }: Props) => {
  const { show } = movie;
  const featureFlags = useFeatureFlags();
  const isNewCardVisualEnabled = useMemo(
    () =>
      featureFlags.some(
        (flag) => flag.key === "new-movie-card-visual" && flag.enabled,
      ),
    [featureFlags],
  );
  const onImageError = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.style.display = "none";
  };
  const onFavoriteClick = () =>
    onToggleFavorite(movie, Boolean(show.isFavorite));
  const premiered =
    [show.premiered?.slice(0, 4), show.language].filter(Boolean).join(" · ") ||
    "Details coming soon";
  const genres = show.genres.slice(0, 2).join(" / ") || "Genre unavailable";

  return {
    premiered,
    genres,
    isNewCardVisualEnabled,
    onImageError,
    onFavoriteClick,
  };
};
