import { DialogPopover } from "~/ui/DialogPopover/DialogPopover";
import { Form } from "./Form/Form";
import { usePresenter } from "./logic";

export function AuthPopover() {
  const presenter = usePresenter();

  return (
    <DialogPopover
      open={presenter.isOpen}
      onClose={presenter.handleClose}
      header="Войти в credits"
      description="Только почта — без пароля и кода подтверждения."
      body={
        <Form loading={presenter.loading} handleLogin={presenter.handleLogin} />
      }
      closeDisabled={presenter.loading}
      closeLabel="Закрыть окно авторизации"
    />
  );
}
