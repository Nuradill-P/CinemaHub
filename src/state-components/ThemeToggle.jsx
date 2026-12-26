import { useState } from "react";

/**
 * ДЗ №3, сценарий 1: переключение темы Dark/Light в Header.
 * Переключает CSS-класс на главной обёртке приложения.
 */
function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  const wrapperStyle = {
    padding: "16px",
    borderRadius: "8px",
    background: isDarkMode ? "#0f0f0f" : "#f5f5f5",
    color: isDarkMode ? "#fff" : "#111",
    transition: "background 0.2s, color 0.2s",
  };

  return (
    <div
      className={isDarkMode ? "app-wrapper theme-dark" : "app-wrapper theme-light"}
      style={wrapperStyle}
    >
      <button onClick={toggleTheme}>
        {isDarkMode ? "🌙 Тёмная тема" : "☀️ Светлая тема"}
      </button>
    </div>
  );
}

export default ThemeToggle;