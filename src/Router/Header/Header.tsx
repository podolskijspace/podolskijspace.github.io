import { Link } from "react-router-dom";
import { Button } from "~/ui/Button/Button";
import { usePresenter } from "./logic";
import styles from "./Header.module.css";

export function Header() {
  const { handleLogin, handleLogout, user, isAdmin } = usePresenter();
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Link className={styles.brand} to="/">
          credits<span className={styles.brandDot}>✳</span>
        </Link>
        <nav className={styles.nav} aria-label="Основная навигация">
          <Link className={styles.link} to="/">
            Главная
          </Link>
          {user && (
            <Link className={styles.link} to="/favorites">
              Избранное
            </Link>
          )}
        </nav>
      </div>
      {user && (
        <div className={styles.account}>
          {isAdmin && (
            <Link
              className={styles.adminLink}
              to="/admin/feature-flags"
              aria-label="Manage feature flags"
              title="Manage feature flags"
            >
              ⚙
            </Link>
          )}
          <span className={styles.email} title={user.email}>
            {user.email}
          </span>
          <Button className={styles.authButton} onClick={handleLogout}>
            Logout
          </Button>
        </div>
      )}
      {!user && (
        <Button
          className={styles.authButton}
          onClick={handleLogin}
          aria-haspopup="dialog"
        >
          Login
        </Button>
      )}
    </header>
  );
}
