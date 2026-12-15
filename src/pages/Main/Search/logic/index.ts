import type { ChangeEvent, Dispatch } from "react";

interface Props {
  onSearch: Dispatch<string>;
}

export const usePresenter = ({ onSearch }: Props) => {
  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    onSearch(event.target.value);
  };

  return { handleSearch };
};
