import { useState } from 'react';
import Trigger from './Trigger';
import './App.css';
import { AppProvider } from './AppProvider';
import SlowList from './components/lists/SlowList';
import SlowListUseMemo from './components/lists/SlowListUseMemo';
import SlowListUseCallback from './components/lists/SlowListUseCallback';
import SlowListVirtualized from './components/lists/SlowListVirtualized';

function App() {
  const [appTick, setAppTick] = useState(0);
  const [baseEnabled, setBaseEnabled] = useState(false);
  const [memoEnabled, setMemoEnabled] = useState(false);
  const [callbackEnabled, setCallbackEnabled] = useState(false);
  const [virtEnabled, setVirtEnabled] = useState(false);

  return (
    <>
      
      {/*El Provider debe envolver a TODOS los componentes que necesiten los datos */}
       <AppProvider>
         <div className="lab-shell">
           <div className="lab-header">
             <div>
               <h1 className="lab-title">F1 Performance Lab</h1>
               <p className="lab-subtitle">
                 Compara diferentes técnicas de optimización sobre la misma lista pesada.
               </p>
             </div>
             <div className="lab-metrics">
               <div>
                 Tick de App (UI local): <strong>{appTick}</strong>
               </div>
               <div style={{ fontSize: "0.8rem" }}>
                 Usa los botones para forzar re-renders y observar el impacto en cada lista.
               </div>
             </div>
           </div>
           <div className="lab-trigger">
             <Trigger
               onRerenderApp={() => setAppTick((t) => t + 1)}
             />
           </div>
           <div className="lab-grid">
             <section className="lab-card">
               <div className="lab-card-label lab-label-base">Base</div>
               <h2>Sin optimización</h2>
               {baseEnabled ? (
                 <>
                   <button
                     className="lab-toggle-button"
                     onClick={() => setBaseEnabled(false)}
                   >
                     Desactivar componente
                   </button>
                   <SlowList />
                 </>
               ) : (
                 <>
                   <button
                     className="lab-toggle-button"
                     onClick={() => setBaseEnabled(true)}
                   >
                     Activar componente
                   </button>
                   <p className="lab-metric-text">
                     Esta es la lista sin optimización. Se montará sólo al activarla.
                   </p>
                 </>
               )}
             </section>
             <section className="lab-card">
               <div className="lab-card-label lab-label-memo">useMemo</div>
               <h2>Memoización de datos</h2>
               {memoEnabled ? (
                 <>
                   <button
                     className="lab-toggle-button"
                     onClick={() => setMemoEnabled(false)}
                   >
                     Desactivar componente
                   </button>
                   <SlowListUseMemo />
                 </>
               ) : (
                 <>
                   <button
                     className="lab-toggle-button"
                     onClick={() => setMemoEnabled(true)}
                   >
                     Activar componente
                   </button>
                   <p className="lab-metric-text">
                     Variante con <code>useMemo</code>. Se montará sólo al activarla.
                   </p>
                 </>
               )}
             </section>
             <section className="lab-card">
               <div className="lab-card-label lab-label-callback">useCallback</div>
               <h2>Callbacks + memo de filas</h2>
               {callbackEnabled ? (
                 <>
                   <button
                     className="lab-toggle-button"
                     onClick={() => setCallbackEnabled(false)}
                   >
                     Desactivar componente
                   </button>
                   <SlowListUseCallback />
                 </>
               ) : (
                 <>
                   <button
                     className="lab-toggle-button"
                     onClick={() => setCallbackEnabled(true)}
                   >
                     Activar componente
                   </button>
                   <p className="lab-metric-text">
                     Usa <code>useCallback</code> y <code>React.memo</code>.
                     Se activará sólo cuando lo necesites.
                   </p>
                 </>
               )}
             </section>
             <section className="lab-card">
               <div className="lab-card-label lab-label-virt">Virtualización</div>
               <h2>Renderizado virtualizado</h2>
               {virtEnabled ? (
                 <>
                   <button
                     className="lab-toggle-button"
                     onClick={() => setVirtEnabled(false)}
                   >
                     Desactivar componente
                   </button>
                   <SlowListVirtualized />
                 </>
               ) : (
                 <>
                   <button
                     className="lab-toggle-button"
                     onClick={() => setVirtEnabled(true)}
                   >
                     Activar componente
                   </button>
                   <p className="lab-metric-text">
                     La lista virtualizada con <code>react-window</code> se montará
                     sólo al activarla.
                   </p>
                 </>
               )}
             </section>
           </div>
         </div>
       </AppProvider>
    </>
  );
}

export default App;
