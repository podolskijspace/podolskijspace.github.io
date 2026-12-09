import { useId, useRef, useState, type FormEvent } from "react";

type Params = {
  loading: boolean;
  handleLogin: (email: string) => Promise<void>;
};

export const usePresenter = ({ loading, handleLogin }: Params) => {
  const emailRef = useRef<HTMLInputElement>(null);
  const [emailError, setEmailError] = useState("");
  const emailErrorId = useId();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading || !emailRef.current) return;

    const email = emailRef.current.value.trim();
    let message = "";
    if (!email) message = "Введите почту.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      message = "Введите почту в формате name@example.com.";
    }

    setEmailError(message);
    if (message) {
      emailRef.current.focus();
      return;
    }
    handleLogin(email);
  };

  return {
    emailRef,
    emailError,
    emailErrorId,
    onSubmit,
    onEmailChange: () => setEmailError(""),
  };
};
