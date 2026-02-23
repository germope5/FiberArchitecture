import { useContext, useMemo, useRef } from "react";
import { AppContext } from "../../AppProvider";

function SlowListUseMemo() {
  const { user, counter } = useContext(AppContext);
  const renderCount = useRef(0);
  renderCount.current++;

  const items = useMemo(
    () => Array.from({ length: 10000 }, (_, index) => `Item ${index}`),
    []
  );

  const heavyText = useMemo(
    () => Array(500).fill("x").join(""),
    []
  );

  const start = performance.now();
  const listItems = items.map((item, i) => (
    <li key={i}>
      {item} - {heavyText}
    </li>
  ));
  const renderMs = performance.now() - start;

  return (
    <div>
      <h3>Piloto (useMemo): {user.name}</h3>
      <p style={{ margin: "6px 0 12px" }}>
        Context counter: <strong>{counter}</strong> | Renders:{" "}
        <strong>{renderCount.current}</strong> | Render ms:{" "}
        <strong>{renderMs.toFixed(1)}</strong>
      </p>
      <p style={{ marginBottom: "8px" }}>
        Lista pesada memorizada: no se recalcula el array ni el texto
        mientras no cambien sus dependencias.
      </p>
      <ul className="lab-scroll-list">
        {listItems}
      </ul>
    </div>
  );
}

export default SlowListUseMemo;
