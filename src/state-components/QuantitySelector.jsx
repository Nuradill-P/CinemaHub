import { useState } from "react";

/**
 * ДЗ №3, сценарий 6: счётчик количества (здесь — число билетов на сеанс).
 * Кнопки +/-, не даём опуститься ниже 1.
 */
function QuantitySelector() {
  const [quantity, setQuantity] = useState(1);

  const decrease = () => setQuantity((prev) => Math.max(1, prev - 1));
  const increase = () => setQuantity((prev) => prev + 1);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <button onClick={decrease}>-</button>
      <span>{quantity} билет(ов)</span>
      <button onClick={increase}>+</button>
    </div>
  );
}

export default QuantitySelector;
