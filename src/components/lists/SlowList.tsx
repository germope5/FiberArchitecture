import { useContext, useRef } from "react";
import { AppContext } from "../../AppProvider";

function SlowList() {
  const { user, counter } = useContext(AppContext);
  const renderCount = useRef(0);
  renderCount.current++;

  console.log("🐢 SlowList: ¡Procesando 10,000 elementos!");

  const start = performance.now();

  const items = Array.from({ length: 10000 }, (_, index) => `Item ${index}`);
  const listItems = items.map((item, i) => (
    <li key={i}>
      {item} - {Array(500).fill("x").join("")}
    </li>
  ));

  const renderMs = performance.now() - start;

  return (
    <div>
      <h3>Piloto: {user.name}</h3>
      <p style={{ margin: "6px 0 12px" }}>
        Context counter: <strong>{counter}</strong> | Renders:{" "}
        <strong>{renderCount.current}</strong> | Render+CPU ms:{" "}
        <strong>{renderMs.toFixed(1)}</strong>
      </p>
      <ul className="lab-scroll-list">
        {listItems}
      </ul>
    </div>
  );
}

export default SlowList;
