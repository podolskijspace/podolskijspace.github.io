import { Navigate } from "react-router-dom";
import { Button } from "~/ui/Button/Button";
import { usePresenter } from "./logic";
import styles from "./FeatureFlags.module.css";

export function FeatureFlags() {
  const { isAdmin, flags, loading, onToggleFlag } = usePresenter();

  if (!isAdmin) return <Navigate to="/" replace />;

  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <p className={styles.eyebrow}>Administration</p>
        <h1>Feature flags</h1>
        <p className={styles.description}>
          Manage application features. Changes take effect immediately in this
          session.
        </p>
      </div>
      <div className={styles.list}>
        {flags.map((flag) => (
          <article className={styles.flag} key={flag.key}>
            <div className={styles.flagInfo}>
              <h2>{flag.name}</h2>
              <p>{flag.description}</p>
              <code>{flag.key}</code>
            </div>
            <div className={styles.flagControl}>
              <span
                className={flag.enabled ? styles.enabled : styles.disabled}
                aria-live="polite"
              >
                {flag.enabled ? "Enabled" : "Disabled"}
              </span>
              <Button
                className={styles.toggle}
                aria-pressed={flag.enabled}
                disabled={loading}
                onClick={onToggleFlag(flag.key, !flag.enabled)}
              >
                {flag.enabled ? "Disable" : "Enable"}
              </Button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
