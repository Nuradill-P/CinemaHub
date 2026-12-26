import ThemeToggle from "./state-components/ThemeToggle";
import QuickViewModal from "./state-components/QuickViewModal";
import SearchBar from "./state-components/SearchBar";
import CategoryFilter from "./state-components/CategoryFilter";
import Pagination from "./state-components/Pagination";
import QuantitySelector from "./state-components/QuantitySelector";
import { FavoritesDemo } from "./state-components/FavoriteButton";
import SortDropdown from "./state-components/SortDropdown";

const movies = [
  { id: 1, title: "Дюна: Часть вторая", description: "Арракис в огне войны.", genre: "Фантастика", rating: 4.8, year: 2024 },
  { id: 2, title: "Оппенгеймер", description: "Создатель атомной бомбы.", genre: "Драма", rating: 4.6, year: 2023 },
  { id: 3, title: "Барби", description: "Кукла в реальном мире.", genre: "Комедия", rating: 4.2, year: 2023 },
];

/**
 * ДЗ №3: демонстрация всех 8 сценариев useState, доступных в методичке.
 * Заданий 9–15 в исходном файле нет — он обрывается на SortDropdown.
 */
function StateDemo() {
  return (
    <div style={{ color: "#fff", display: "flex", flexDirection: "column", gap: "24px" }}>
      <section>
        <h3>1. Тема оформления</h3>
        <ThemeToggle />
      </section>

      <section>
        <h3>2. Быстрый просмотр (QuickViewModal)</h3>
        <QuickViewModal movies={movies} />
      </section>

      <section>
        <h3>3. Поиск по каталогу</h3>
        <SearchBar movies={movies} />
      </section>

      <section>
        <h3>4. Фильтр по жанрам</h3>
        <CategoryFilter movies={movies} />
      </section>

      <section>
        <h3>5. Пагинация</h3>
        <Pagination totalPages={5} />
      </section>

      <section>
        <h3>6. Количество билетов</h3>
        <QuantitySelector />
      </section>

      <section>
        <h3>7. Избранное</h3>
        <FavoritesDemo movies={movies} />
      </section>

      <section>
        <h3>8. Сортировка</h3>
        <SortDropdown movies={movies} />
      </section>
    </div>
  );
}

export default StateDemo;
