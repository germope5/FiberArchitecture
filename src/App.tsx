import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import Trigger from './Trigger';
import './App.css';
import { AppProvider } from './AppProvider';
import SlowList from './components/lists/SlowList';
import SlowListUseMemo from './components/lists/SlowListUseMemo';
import SlowListUseCallback from './components/lists/SlowListUseCallback';
import SlowListVirtualized from './components/lists/SlowListVirtualized';

function App() {
  const [count, setCount] = useState(0);
  const [appTick, setAppTick] = useState(0);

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
             <Trigger onRerenderApp={() => setAppTick((t) => t + 1)} />
           </div>
           <div className="lab-grid">
             <section className="lab-card">
               <div className="lab-card-label lab-label-base">Base</div>
               <h2>Sin optimización</h2>
               <SlowList />
             </section>
             <section className="lab-card">
               <div className="lab-card-label lab-label-memo">useMemo</div>
               <h2>Memoización de datos</h2>
               <SlowListUseMemo />
             </section>
             <section className="lab-card">
               <div className="lab-card-label lab-label-callback">useCallback</div>
               <h2>Callbacks + memo de filas</h2>
               <SlowListUseCallback />
             </section>
             <section className="lab-card">
               <div className="lab-card-label lab-label-virt">Virtualización</div>
               <h2>Renderizado virtualizado</h2>
               <SlowListVirtualized />
             </section>
           </div>
         </div>
       </AppProvider>
    </>
  );
}

export default App;
