import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, Outlet, Route, Routes, useLocation } from "react-router-dom";
import Container from "./components/Container";
import Navigation from "./components/Navigation";
import Logo from "./components/Logo";
import UserProfile from "./components/UserProfile";
import HeroSection from "./components/HeroSection";
import SectionHeader from "./components/SectionHeader";
import MovieCatalog from "./components/MovieCatalog";
import MovieNotice from "./components/MovieNotice";
import StatCard from "./components/StatCard";
import Comment from "./components/Comment";
import Modal from "./components/Modal";
import Footer from "./components/Footer";
import Button from "./components/Button";
import ThemeControl from "./components/ThemeControl";

const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const MovieDetailsPage = lazy(() => import("./pages/MovieDetailsPage"));
const FavoritesPage = lazy(() => import("./pages/FavoritesPage"));

const navItems = [
  { id: 1, label: "Главная", link: "/" },
  { id: 2, label: "Фильмы", link: "/movies" },
  { id: 3, label: "Избранное", link: "/favorites" },
];

const stats = [
  { title: "Фильмов в базе", value: 1240, change: 4, isPositive: true },
  { title: "Новых за месяц", value: 32, change: 12, isPositive: true },
  { title: "Отменённых сеансов", value: 3, change: 2, isPositive: false },
];

const comments = [
  {
    authorName: "Данияр",
    authorRole: "Кинокритик",
    avatar: "https://i.pravatar.cc/100?img=12",
    text: "Один из лучших фильмов года!",
    date: "12.09.2026",
  },
];

const socialLinks = [
  { platform: "instagram", url: "#", icon: "IG" },
  { platform: "telegram", url: "#", icon: "TG" },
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

      <Footer copyrightText="© 2026 CinemaHub. Все права защищены." socialLinks={socialLinks} />
    </div>
  );
}

function HomePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openTrailer = (event) => {
    event.currentTarget.focus({ preventScroll: true });
    setIsModalOpen(true);
  };

  return (
    <>
      <HeroSection
        heading="CinemaHub"
        subheading="Найдите фильм и сохраните его в избранное"
        buttonText="Смотреть трейлер"
        onTrailerClick={openTrailer}
      />
      <MovieCatalog />

      <section aria-label="Статистика">
        <SectionHeader title="Статистика" subtitle="Демонстрационные данные" />
        <div className="stats-grid">
          {stats.map((item) => <StatCard key={item.title} {...item} />)}
        </div>
      </section>

      <section aria-label="Отзывы зрителей">
        <SectionHeader title="Отзывы зрителей" />
        {comments.map((comment) => <Comment key={comment.authorName} {...comment} />)}
      </section>

      <Button text="Открыть трейлер" variant="outline" onClick={openTrailer} />
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <Modal.Header>Трейлер: Дюна 2</Modal.Header>
        <Modal.Body><p>Здесь будет видеоплеер с трейлером.</p></Modal.Body>
        <Modal.Footer><Modal.Close>Закрыть трейлер</Modal.Close></Modal.Footer>
      </Modal>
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

export default App;
