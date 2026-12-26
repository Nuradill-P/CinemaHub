import PropTypes from "prop-types";

/**
 * Виджет метрики в аналитическом блоке (например, "Фильмов в базе").
 * Props: title, value, change, isPositive
 */
function StatCard({ title, value, change, isPositive }) {
  return (
    <div className="stat-card">
      <div className="stat-card__title">{title}</div>
      <div className="stat-card__value">{value}</div>
      <div className={isPositive ? "stat-card__positive" : "stat-card__negative"}>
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
