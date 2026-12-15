import type { Movie } from "~/types/movie";

interface Props {
  show: Movie.Show;
}
export const usePresenter = ({ show }: Props) => {
  const premiered =
    [show.premiered?.slice(0, 4), show.language].filter(Boolean).join(" · ") ||
    "Details coming soon";
  const genres = show.genres.slice(0, 2).join(" / ") || "Genre unavailable";

  return { premiered, genres };
};
