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
import ThemeControl from "./components/ThemeControl";

const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const MovieDetailsPage = lazy(() => import("./pages/MovieDetailsPage"));
const FavoritesPage = lazy(() => import("./pages/FavoritesPage"));

const navItems = [
  { id: 1, label: "Главная", link: "/" },
  { id: 2, label: "Фильмы", link: "/movies" },
  { id: 3, label: "Избранное", link: "/favorites" },
];

function SiteLayout() {
  return (
    <div className="home-page">
      <Container>
        <header className="site-header">
          <Link className="brand" to="/">
            <Logo src="/logo.svg" altText="" width={38} height={38} />
            <span>CinemaHub</span>
          </Link>
          <Navigation navItems={navItems} />
          <div className="site-actions">
            <ThemeControl />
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
  return (
    <>
      <HeroSection
        heading="CinemaHub"
        subheading="Найдите фильм и сохраните его в избранное"
        linkText="Открыть каталог"
        linkTo="/movies"
      />
      <MovieCatalog />
    </>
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
          <MovieNotice>Загружаем страницу…</MovieNotice>
        </main>
      </Container>
    }>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="movies" element={<MovieCatalog standalone />} />
          <Route path="movie/:id" element={<MovieDetailsPage />} />
          <Route path="favorites" element={<FavoritesPage />} />
          <Route path="*" element={
            <section className="content-page">
              <h1>404. Страница не найдена</h1>
              <Link to="/">На главную</Link>
            </section>
          } />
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
