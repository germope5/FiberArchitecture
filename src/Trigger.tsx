import { useContext, useRef } from "react";
import { AppContext } from "./AppProvider";

type TriggerProps = {
  onRerenderApp?: () => void;
};

function Trigger({ onRerenderApp }: TriggerProps) {
  const { counter, setCounter } = useContext(AppContext);
  const renderCount = useRef(0);
  renderCount.current++;
  
  console.log("🏎️ Botón Trigger: Renderizando");

  const start = performance.now();
  const elapsedMs = performance.now() - start;

  return (
    <div
      style={{
        padding: "0.9rem 1rem",
        borderRadius: "0.9rem",
        border: "1px solid rgba(148,163,184,0.45)",
        background:
          "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(15,23,42,0.8))",
        display: "flex",
        flexWrap: "wrap",
        gap: "0.75rem",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div>
        <p style={{ margin: 0, fontSize: "0.9rem" }}>
          Contador Global (Context): <strong>{counter}</strong>
        </p>
        <p style={{ margin: "2px 0 0", fontSize: "0.8rem", color: "#9ca3af" }}>
          Renders Trigger: <strong>{renderCount.current}</strong> | Render ms:{" "}
          <strong>{elapsedMs.toFixed(2)}</strong>
        </p>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
        <button onClick={() => setCounter((c: number) => c + 1)}>
          Aumentar RPM (Context)
        </button>
        {onRerenderApp ? (
          <button onClick={onRerenderApp}>
            Re-render sólo App (UI)
          </button>
        ) : null}
      </div>
    </div>
  );
}

export default Trigger;