import PropTypes from "prop-types";
import { lazy, Suspense, useEffect, useRef } from "react";
import { Link, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Container from "./components/Container";
import Navigation from "./components/Navigation";
import Logo from "./components/Logo";
import UserProfile from "./components/UserProfile";
import HeroSection from "./components/HeroSection";
import MovieCatalog from "./components/MovieCatalog";
import MovieNotice from "./components/MovieNotice";
import Footer from "./components/Footer";
import ThemeToggle from "./components/ThemeToggle";
import ProtectedRoute from "./components/ProtectedRoute";
import ProfilePage from "./pages/ProfilePage";
import useDocumentTitle from "./hooks/useDocumentTitle";
import { useFavorites } from "./context/FavoritesContext";

const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const MovieDetailsPage = lazy(() => import("./pages/MovieDetailsPage"));
const FavoritesPage = lazy(() => import("./pages/FavoritesPage"));

const navItems = [
  { id: 1, label: "Главная", link: "/" },
  { id: 2, label: "Фильмы", link: "/movies" },
  { id: 3, label: "Избранное", link: "/favorites" },
];

function SiteLayout() {
  const { favoriteCount } = useFavorites();

  return (
    <div className="home-page">
      <Container maxWidth="1520px">
        <header className="site-header">
          <Link className="brand" to="/">
            <Logo src="/logo.svg" altText="" width={38} height={38} />
            <span>CinemaHub</span>
          </Link>
          <Navigation navItems={navItems} favoriteCount={favoriteCount} />
          <div className="site-actions">
            <ThemeToggle />
            <UserProfile />
          </div>
        </header>

        <main className="home-content" tabIndex={-1}>
          <Outlet />
        </main>
      </Container>

      <Footer copyrightText="© 2026 CinemaHub" />
    </div>
  );
}

function HomePage() {
  useDocumentTitle("CinemaHub — Главная");

  return (
    <>
      <HeroSection
        heading="CinemaHub"
        subheading="Откройте для себя мир японской анимации"
        linkText="Открыть каталог"
        linkTo="/movies"
      />
      <MovieCatalog />
    </>
  );
}

function CatalogPage() {
  useDocumentTitle("Каталог фильмов — CinemaHub");
  return <MovieCatalog standalone />;
}

function NotFoundPage() {
  useDocumentTitle("Страница не найдена — CinemaHub");
  return (
    <section className="content-page">
      <div className="empty-panel empty-panel--not-found">
        <h1>404. Страница не найдена</h1>
        <p>Проверьте адрес или вернитесь на главную.</p>
        <Link className="btn btn--primary" to="/">На главную</Link>
      </div>
    </section>
  );
}

function RouteFocus({ pathname, previousPath }) {
  useEffect(() => {
    if (previousPath.current !== pathname) {
      document.querySelector("main")?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      previousPath.current = pathname;
    }
  }, [pathname, previousPath]);

  return null;
}

function App() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  return (
    <Suspense fallback={
      <Container>
        <main className="home-content">
          <MovieNotice loading>Загружаем страницу…</MovieNotice>
        </main>
      </Container>
    }>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="movies" element={<CatalogPage />} />
          <Route path="movie/:id" element={<MovieDetailsPage />} />
          <Route path="favorites" element={<FavoritesPage />} />
          <Route element={<ProtectedRoute />}>
            <Route path="profile" element={<ProfilePage />} />
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route path="register" element={<RegisterPage />} />
      </Routes>
      <RouteFocus pathname={pathname} previousPath={previousPath} />
    </Suspense>
  );
}

RouteFocus.propTypes = {
  pathname: PropTypes.string.isRequired,
  previousPath: PropTypes.shape({ current: PropTypes.string.isRequired }).isRequired,
};

export default App;
