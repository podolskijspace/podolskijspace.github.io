import type { ReactNode } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { usePresenter } from "./logic";
import styles from "./DialogPopover.module.css";

type DialogPopoverProps = {
  open: boolean;
  onClose: () => void;
  header: ReactNode;
  body: ReactNode;
  description?: ReactNode;
  closeDisabled?: boolean;
  closeLabel?: string;
};

export function DialogPopover({
  open,
  onClose,
  header,
  body,
  description = null,
  closeDisabled = false,
  closeLabel = "Закрыть окно",
}: DialogPopoverProps) {
  const { handleOpenChange } = usePresenter({ onClose, closeDisabled });

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Backdrop className={styles.backdrop} />
        <Dialog.Popup className={styles.popup}>
          <Dialog.Title className={styles.title}>{header}</Dialog.Title>
          {description && (
            <Dialog.Description className={styles.description}>
              {description}
            </Dialog.Description>
          )}
          {body}
          <Dialog.Close
            className={styles.close}
            disabled={closeDisabled}
            aria-label={closeLabel}
          >
            ×
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
