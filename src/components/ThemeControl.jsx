import PropTypes from "prop-types";
import { useTheme } from "../context/ThemeContext";

export default function ThemeControl({ label = "Тема оформления" }) {
  const { theme, setTheme } = useTheme();

  return (
    <label className="theme-control">
      <span className="visually-hidden">{label}</span>
      <select value={theme} onChange={(event) => setTheme(event.target.value)}>
        <option value="system">Системная тема</option>
        <option value="light">Светлая тема</option>
        <option value="dark">Тёмная тема</option>
      </select>
    </label>
  );
}

ThemeControl.propTypes = { label: PropTypes.string };
