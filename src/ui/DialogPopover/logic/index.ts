interface Props {
  onClose: () => void;
  closeDisabled: boolean;
}

export const usePresenter = ({ onClose, closeDisabled }: Props) => {
  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen && !closeDisabled) onClose();
  };

  return { handleOpenChange };
};
