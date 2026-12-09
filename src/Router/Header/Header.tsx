import { Link } from "react-router-dom";
import { Button } from "~/ui/Button/Button";
import { usePresenter } from "./logic";
import styles from "./Header.module.css";

export function Header() {
  const { handleLogin, handleLogout, handleFavoritesClick, user } =
    usePresenter();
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
          <Link
            className={styles.link}
            to="/favorites"
            onClick={handleFavoritesClick}
          >
            Избранное
          </Link>
        </nav>
      </div>
      {user && (
        <div className={styles.account}>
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
