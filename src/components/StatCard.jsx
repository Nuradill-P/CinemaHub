import PropTypes from "prop-types";

/**
 * Виджет метрики в аналитическом блоке (например, "Фильмов в базе").
 * Props: title, value, change, isPositive
 */
function StatCard({ title, value, change, isPositive }) {
  return (
    <div style={{ padding: "16px", background: "#1a1a1a", color: "#fff", borderRadius: "8px" }}>
      <div style={{ fontSize: "13px", color: "#999" }}>{title}</div>
      <div style={{ fontSize: "24px", fontWeight: 700 }}>{value}</div>
      <div style={{ color: isPositive ? "#3fce6a" : "#e5484d" }}>
        {isPositive ? "▲" : "▼"} {change}%
      </div>
    </div>
  );
}

StatCard.propTypes = {
  title: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  change: PropTypes.number.isRequired,
  isPositive: PropTypes.bool.isRequired,
};

export default StatCard;
