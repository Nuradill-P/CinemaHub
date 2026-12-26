import { useState } from "react";
import Container from "./components/Container";
import Navigation from "./components/Navigation";
import Logo from "./components/Logo";
import UserProfile from "./components/UserProfile";
import HeroSection from "./components/HeroSection";
import SectionHeader from "./components/SectionHeader";
import CategoryFilter from "./components/CategoryFilter";
import MovieCard from "./components/MovieCard";
import StatCard from "./components/StatCard";
import Comment from "./components/Comment";
import Modal from "./components/Modal";
import Footer from "./components/Footer";
import RegisterPage from "./pages/RegisterPage";
import Button from "./components/Button";

// --- мок-данные (в реальном проекте позже придут из API через useEffect) ---
const navItems = [
  { id: 1, label: "Главная", link: "/" },
  { id: 2, label: "Фильмы", link: "/movies" },
  { id: 3, label: "Избранное", link: "/favorites" },
];

const movies = [
  {
    id: 1,
    title: "Дюна: Часть вторая",
    description: "Продолжение эпической саги о планете Арракис.",
    imageUrl: "/images/science-fiction.webp",
    rating: 4.8,
    reviewsCount: 1204,
    genre: "Фантастика",
  },
  {
    id: 2,
    title: "Оппенгеймер",
    description: "История создателя атомной бомбы.",
    imageUrl: "/images/drama.webp",
    rating: 4.6,
    reviewsCount: 980,
    genre: "Драма",
  },
  {
    id: 3,
    title: "Барби",
    description: "Кукла Барби отправляется в реальный мир.",
    imageUrl: "/images/comedy.webp",
    rating: 4.2,
    reviewsCount: 750,
    genre: "Комедия",
  },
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

const categories = ["Все", "Фантастика", "Драма", "Комедия"];

function HomePage() {
  const [activeCategory, setActiveCategory] = useState("Все");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredMovies =
    activeCategory === "Все"
      ? movies
      : movies.filter((m) => m.genre === activeCategory);

  return (
    <div className="home-page">
      <Container>
        <header className="site-header">
          <a className="brand" href="/">
            <Logo src="/logo.svg" altText="" width={38} height={38} />
            <span>CinemaHub</span>
          </a>
          <Navigation navItems={navItems} />
          <UserProfile />
        </header>

        <main className="home-content">
          <HeroSection
            heading="CinemaHub"
            subheading="Лучшие фильмы этого месяца — в одном месте"
            buttonText="Смотреть трейлер"
            onTrailerClick={() => setIsModalOpen(true)}
          />

          <section className="catalog-section" aria-label="Каталог фильмов">
            <div className="catalog-header">
              <SectionHeader title="Каталог фильмов" />
              <CategoryFilter
                categories={categories}
                activeCategory={activeCategory}
                onSelect={setActiveCategory}
              />
            </div>
            <div className="movie-grid">
              {filteredMovies.map((movie) => (
                <MovieCard key={movie.id} {...movie} />
              ))}
            </div>
          </section>

          <section aria-label="Статистика">
            <SectionHeader title="Статистика" />
            <div className="stats-grid">
              {stats.map((s) => (
                <StatCard key={s.title} {...s} />
              ))}
            </div>
          </section>

          <section aria-label="Отзывы зрителей">
            <SectionHeader title="Отзывы зрителей" />
            {comments.map((c) => (
              <Comment key={c.authorName} {...c} />
            ))}
          </section>

          <Button text="Открыть трейлер" variant="outline" onClick={() => setIsModalOpen(true)} />
          <Modal isOpen={isModalOpen} title="Трейлер: Дюна 2" onClose={() => setIsModalOpen(false)}>
            <p>Здесь будет видеоплеер с трейлером.</p>
          </Modal>
        </main>
      </Container>

      <Footer copyrightText="© 2026 CinemaHub. Все права защищены." socialLinks={socialLinks} />
    </div>
  );
}

function App() {
  return window.location.pathname === "/register" ? <RegisterPage /> : <HomePage />;
}

export default App;
