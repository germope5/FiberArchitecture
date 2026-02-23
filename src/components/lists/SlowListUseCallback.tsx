import React, { useCallback, useContext, useMemo, useRef } from "react";
import { AppContext } from "../../AppProvider";

type SlowItemProps = {
  index: number;
  item: string;
  heavyText: string;
  onItemClick: (index: number) => void;
};

const SlowItem = React.memo(function SlowItem({ index, item, heavyText, onItemClick }: SlowItemProps) {
  return (
    <li onClick={() => onItemClick(index)} style={{ cursor: "pointer" }}>
      {item} - {heavyText}
    </li>
  );
});

function SlowListUseCallback() {
  const { user, counter } = useContext(AppContext);
  const renderCount = useRef(0);
  renderCount.current++;
  const clickCount = useRef(0);
  const [, forceLocalUpdate] = React.useState(0);

  const items = useMemo(
    () => Array.from({ length: 10000 }, (_, index) => `Item ${index}`),
    []
  );

  const heavyText = useMemo(
    () => Array(500).fill("x").join(""),
    []
  );

  const onItemClick = useCallback((index: number) => {
    // Esto fuerza un re-render local SIN tocar el Context,
    // útil para ver qué tan estable se mantiene la lista.
    clickCount.current++;
    forceLocalUpdate((x) => x + 1);
    if (clickCount.current % 2000 === 0) {
      // log ocasional para no spamear
      console.log("✅ Clicks en items:", clickCount.current, "último index:", index);
    }
  }, []);

  const start = performance.now();
  const listItems = items.map((item, index) => (
    <SlowItem
      key={index}
      index={index}
      item={item}
      heavyText={heavyText}
      onItemClick={onItemClick}
    />
  ));
  const renderMs = performance.now() - start;

  return (
    <div>
      <h3>Piloto (useCallback): {user.name}</h3>
      <p style={{ margin: "6px 0 12px" }}>
        Context counter: <strong>{counter}</strong> | Renders:{" "}
        <strong>{renderCount.current}</strong> | Render ms:{" "}
        <strong>{renderMs.toFixed(1)}</strong> | Clicks (local):{" "}
        <strong>{clickCount.current}</strong>
      </p>
      <p style={{ marginBottom: "8px" }}>
        Cada fila es un componente memorizado y la función de render se
        mantiene estable con <code>useCallback</code>. Haz click en items para
        forzar re-render local.
      </p>
      <ul className="lab-scroll-list">
        {listItems}
      </ul>
    </div>
  );
}

export default SlowListUseCallback;
