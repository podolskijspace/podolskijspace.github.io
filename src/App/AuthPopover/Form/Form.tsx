import { Button } from "~/ui/Button/Button";
import { Input } from "~/ui/Input/Input";
import { usePresenter } from "./logic";
import styles from "./Form.module.css";

type FormProps = {
  loading: boolean;
  handleLogin: (email: string) => Promise<void>;
};

export function Form({ loading, handleLogin }: FormProps) {
  const { emailRef, emailError, emailErrorId, onEmailChange, onSubmit } =
    usePresenter({
      loading,
      handleLogin,
    });

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate>
      <Input
        label="Почта"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="you@example.com"
        required
        maxLength={254}
        ref={emailRef}
        onChange={onEmailChange}
        aria-invalid={Boolean(emailError)}
        aria-describedby={emailError ? emailErrorId : undefined}
        disabled={loading}
      />
      {emailError && (
        <p id={emailErrorId} className={styles.error} role="alert">
          {emailError}
        </p>
      )}
      <Button type="submit" disabled={loading}>
        {loading ? "Входим…" : "Войти по почте"}
      </Button>
    </form>
  );
}
