import { startTransition } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";
import useDocumentTitle from "../hooks/useDocumentTitle";
import ThemeControl from "../components/ThemeControl";

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { favoriteCount } = useFavorites();
  const { state } = useLocation();
  const navigate = useNavigate();
  useDocumentTitle("Личный кабинет — CinemaHub");
  const initials = user.name.split(/\s+/u).slice(0, 2)
    .map((word) => [...word][0]).join("").toLocaleUpperCase("ru");

  function handleLogout() {
    // Защищённый маршрут должен закрыться одновременно со сбросом сессии.
    startTransition(() => {
      logout();
      navigate("/", { replace: true });
    });
  }

  return (
    <section className="content-page profile-page">
      <h1>Профиль</h1>
      {state?.registered && (
        <p className="profile-success" role="status">Демонстрационная форма успешно заполнена. Учётная запись не создана.</p>
      )}
      <div className="profile-identity">
        <span className="profile-avatar" aria-hidden="true">{initials}</span>
        <div>
          <p className="profile-name">Имя пользователя: <strong>{user.name}</strong></p>
          <p className="profile-name">Электронная почта: {user.email ?? "недоступна после перезагрузки"}</p>
        </div>
      </div>
      <div className="profile-settings">
        <section className="profile-settings__card">
          <h2>Коллекция</h2>
          <p>Фильмов в избранном: {favoriteCount}</p>
          <Link className="btn btn--primary" to="/favorites">Открыть избранное</Link>
        </section>
        <section className="profile-settings__card">
          <h2>Оформление и сессия</h2>
          <p>Это учебная сессия в этом браузере. Серверная авторизация не используется.</p>
          <div className="profile-actions">
            <ThemeControl label="Тема в личном кабинете" />
            <button type="button" className="filter" onClick={handleLogout}>Выйти</button>
          </div>
        </section>
      </div>
    </section>
  );
}
