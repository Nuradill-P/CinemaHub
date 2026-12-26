import { usePreferences } from "../context/PreferencesContext";

export default function ThemeControl() {
  const { theme, setTheme } = usePreferences();

  return (
    <label className="theme-control">
      <span className="visually-hidden">Тема оформления</span>
      <select value={theme} onChange={(event) => setTheme(event.target.value)}>
        <option value="system">Системная тема</option>
        <option value="light">Светлая тема</option>
        <option value="dark">Тёмная тема</option>
      </select>
    </label>
  );
}
