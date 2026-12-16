import { Navigate, Route, Routes } from "react-router-dom";
import { Main } from "~/pages/Main/Main";
import { Favorites } from "~/pages/Favorites/Favorites";
import { FeatureFlags } from "~/pages/FeatureFlags/FeatureFlags";
import { Header } from "./Header/Header";
import { Footer } from "./Footer/Footer";
import styles from "./Router.module.css";

export function Router() {
  return (
    <div className={styles.page}>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/admin/feature-flags" element={<FeatureFlags />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
