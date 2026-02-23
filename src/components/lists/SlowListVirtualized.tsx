import { useContext, useMemo, useRef } from "react";
import { AppContext } from "../../AppProvider";
import { List } from "react-window";
import type { RowComponentProps } from "react-window";

type RowProps = {
  heavyText: string;
};

const Row = ({ index, style, heavyText }: RowComponentProps<RowProps>) => (
  <div style={style}>
    Item {index} - {heavyText}
  </div>
);

function SlowListVirtualized() {
  const { user, counter } = useContext(AppContext);
  const renderCount = useRef(0);
  renderCount.current++;

  const heavyText = useMemo(
    () => Array(500).fill("x").join(""),
    []
  );

  const start = performance.now();
  const renderMs = performance.now() - start;

  return (
    <div>
      <h3>Piloto (Virtualización): {user.name}</h3>
      <p style={{ margin: "6px 0 12px" }}>
        Context counter: <strong>{counter}</strong> | Renders:{" "}
        <strong>{renderCount.current}</strong> | Render ms:{" "}
        <strong>{renderMs.toFixed(2)}</strong>
      </p>
      <p style={{ marginBottom: "8px" }}>
        Solo se renderizan en el DOM los elementos visibles gracias a{" "}
        <code>react-window</code>.
      </p>
      <List
        defaultHeight={400}
        rowCount={10000}
        rowHeight={35}
        rowComponent={Row}
        rowProps={{ heavyText }}
        style={{ borderRadius: "0.6rem", border: "1px solid #f97316", width: "100%" }}
      />
    </div>
  );
}

export default SlowListVirtualized;
