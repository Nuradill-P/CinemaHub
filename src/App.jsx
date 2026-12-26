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

// --- мок-данные (в реальном проекте позже придут из API через useEffect) ---
const navItems = [
  { id: 1, label: "Главная", link: "/" },
  { id: 2, label: "Фильмы", link: "/movies" },
  { id: 3, label: "Избранное", link: "/favorites" },
  { id: 4, label: "Регистрация", link: "/register" },
];

const currentUser = {
  name: "Аружан",
  avatarUrl: "https://i.pravatar.cc/100?img=5",
  role: "Зритель",
  email: "aruzhan@example.com",
};

const movies = [
  {
    id: 1,
    title: "Дюна: Часть вторая",
    description: "Продолжение эпической саги о планете Арракис.",
    imageUrl: "https://placehold.co/260x340",
    rating: 4.8,
    reviewsCount: 1204,
    genre: "Фантастика",
  },
  {
    id: 2,
    title: "Оппенгеймер",
    description: "История создателя атомной бомбы.",
    imageUrl: "https://placehold.co/260x340",
    rating: 4.6,
    reviewsCount: 980,
    genre: "Драма",
  },
  {
    id: 3,
    title: "Барби",
    description: "Кукла Барби отправляется в реальный мир.",
    imageUrl: "https://placehold.co/260x340",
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
    <div style={{ background: "#0f0f0f", minHeight: "100vh" }}>
      <Container>
        <header style={{ display: "flex", justifyContent: "space-between", padding: "16px 0" }}>
          <Logo src="/logo.svg" altText="CinemaHub" width={36} height={36} />
          <Navigation navItems={navItems} />
          <UserProfile user={currentUser} />
        </header>

        <HeroSection
          heading="CinemaHub"
          subheading="Лучшие фильмы этого месяца — в одном месте"
          buttonText="Смотреть трейлер"
        />

        <SectionHeader title="Каталог фильмов" subtitle="Выберите жанр" align="left" />
        <CategoryFilter
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />

        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", margin: "20px 0" }}>
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} {...movie} />
          ))}
        </div>

        <SectionHeader title="Статистика" align="center" />
        <div style={{ display: "flex", gap: "16px" }}>
          {stats.map((s) => (
            <StatCard key={s.title} {...s} />
          ))}
        </div>

        <SectionHeader title="Отзывы зрителей" align="left" />
        {comments.map((c) => (
          <Comment key={c.authorName} {...c} />
        ))}

        <button onClick={() => setIsModalOpen(true)}>Открыть трейлер</button>
        <Modal isOpen={isModalOpen} title="Трейлер: Дюна 2" onClose={() => setIsModalOpen(false)}>
          <p>Здесь будет видеоплеер с трейлером.</p>
        </Modal>
      </Container>

      <Footer copyrightText="© 2026 CinemaHub. Все права защищены." socialLinks={socialLinks} />
    </div>
  );
}

function App() {
  return window.location.pathname === "/register" ? <RegisterPage /> : <HomePage />;
}

export default App;
