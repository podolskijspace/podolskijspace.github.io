import type { ReactNode } from "react";
import { usePresenter } from "./logic";
import styles from "./SessionInitializer.module.css";

export function SessionInitializer({ children }: { children: ReactNode }) {
  const { loading } = usePresenter();

  if (loading) {
    return (
      <div className={styles.loading} role="status">
        <span className={styles.spinner} aria-hidden="true" />
        <span>Загружаем приложение…</span>
      </div>
    );
  }

  return children;
}
