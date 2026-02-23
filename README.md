## Fiber Architecture Playground – Optimización de listas en React

Este proyecto es un pequeño **laboratorio visual** para explorar cómo diferentes
estrategias de optimización afectan el rendimiento de una misma lista pesada en React.
Está construido con **React + TypeScript + Vite** y pensado para ayudar a entender,
en la práctica, cómo interactúa la **Fiber Architecture** con:

- **Renderizado sin optimización**
- **Memoización con `useMemo`**
- **Memorización de callbacks + `React.memo` (`useCallback`)**
- **Virtualización del render (con `react-window`)**

La idea es que puedas **disparar re-renders controlados** y observar en tiempo real
cómo cada enfoque se comporta en términos de número de renders y tiempo aproximado
de cómputo.

---

## Objetivo del proyecto

- **Simular un componente “lento”** (`SlowList`) que:
  - Renderiza **10.000 elementos**.
  - Cada elemento realiza un trabajo artificialmente pesado (concatenar texto largo).
- **Comparar lado a lado** distintas técnicas de optimización:
  - **Sin optimización**: caso base, todo se recalcula y se re-renderiza.
  - **`useMemo`**: se memorizan los datos pesados (array y texto).
  - **`useCallback` + `React.memo`**: se memorizan callbacks y se memoizan filas.
  - **Virtualización**: solo se renderizan en el DOM los elementos visibles.
- Mostrar **métricas básicas** para cada variante:
  - Número acumulado de renders.
  - Tiempo aproximado de render / cómputo (`performance.now()`).
  - Valor actual del estado global que dispara los re-renders.

Todo esto se monta sobre un **Contexto global** que simula un panel de “telemetría”
tipo F1 (piloto, contador de vueltas/RPM, etc.), ideal para ver cómo la Fiber
Architecture reparte el trabajo entre renders y evita bloquear la UI cuando
aplicamos las optimizaciones correctas.

---

## Estructura principal del código

- **`src/App.tsx`**
  - Punto de entrada de la UI.
  - Muestra la cabecera de Vite/React y el panel principal:
    - Envuelve el laboratorio con `AppProvider`.
    - Renderiza el **Trigger** que dispara re-renders globales y locales.
    - Renderiza las **4 tarjetas** comparativas:
      - `SlowList`
      - `SlowListUseMemo`
      - `SlowListUseCallback`
      - `SlowListVirtualized`

- **`src/AppProvider.tsx`**
  - Define `AppContext` y `AppProvider`.
  - Mantiene el estado global:
    - `user`: piloto (por ejemplo, *Max Verstappen*).
    - `counter`: contador global que usamos como “RPM / vueltas”.
  - Cuando `counter` cambia, React vuelve a renderizar todos los componentes
    que consumen el contexto, permitiendo observar el impacto en cada lista.

- **`src/Trigger.tsx`**
  - Componente de control que:
    - Lee y actualiza `counter` desde el contexto.
    - Opcionalmente recibe `onRerenderApp` para forzar re-render **solo del árbol de `App`** sin tocar el contexto.
  - Muestra:
    - Valor de `counter`.
    - Número de renders del Trigger.
    - Tiempo aproximado de render (`ms`).
  - Botones:
    - **“Aumentar RPM (Context)”**: incrementa `counter` → re-renderiza toda la zona que usa el contexto.
    - **“Re-render sólo App (UI)”**: fuerza un re-render local de `App` sin cambiar `counter`.

- **`src/components/lists/SlowList.tsx`** (base, sin optimización)
  - Genera el array de 10.000 ítems en cada render.
  - Cada ítem concatena un texto largo para simular carga de CPU.
  - Muestra:
    - `Context counter`.
    - **Renders acumulados** del componente.
    - **Tiempo de render + CPU** en milisegundos.

- **`src/components/lists/SlowListUseMemo.tsx`**
  - Usa `useMemo` para:
    - Crear el array de 10.000 ítems **una sola vez** (salvo que cambien dependencias).
    - Crear el texto pesado **una sola vez**.
  - En cada re-render solo se vuelve a mapear el array ya memoizado.
  - Muestra métricas similares a `SlowList` para comparar.

- **`src/components/lists/SlowListUseCallback.tsx`**
  - Divide cada fila en un componente `SlowItem` memorizado con `React.memo`.
  - Usa `useMemo` para los datos pesados (igual que `SlowListUseMemo`).
  - Usa `useCallback` para una función `onItemClick` estable:
    - Forza un re-render local al hacer click en las filas (sin tocar `counter`).
  - Muestra:
    - `Context counter`.
    - Renders acumulados.
    - Tiempo de render.
    - Número de clicks locales sobre los ítems.

- **`src/components/lists/SlowListVirtualized.tsx`**
  - Usa [`react-window`](https://github.com/bvaughn/react-window) para virtualizar la lista.
  - Solo las filas visibles se renderizan en el DOM.
  - El texto pesado se memoiza con `useMemo`.
  - Ideal para ver cómo el DOM se mantiene mucho más liviano aunque la fuente de datos tenga 10.000 filas.

- **`src/App.css`**
  - Define el estilo general (fondo oscuro, fuente, etc.).
  - Estilos del “laboratorio”:
    - `lab-shell`, `lab-header`, `lab-grid`, `lab-card`, `lab-card-label`, etc.
  - `lab-scroll-list`: clase reutilizada para las listas con scroll interno.

---

## Cómo ejecutar el proyecto

Requisitos:

- Node.js (versión moderna, recomendada ≥ 18).

Instalación de dependencias:

```bash
npm install
```

Ejecutar en modo desarrollo:

```bash
npm run dev
```

Luego abre la URL que te muestra la consola (normalmente `http://localhost:5173`)
en tu navegador.

---

## Cómo usar el laboratorio

- Usa los botones del **Trigger**:
  - **Aumentar RPM (Context)**:
    - Incrementa el valor global del contexto.
    - Todas las listas que lean ese valor se re-renderizarán.
  - **Re-render sólo App (UI)**:
    - Fuerza un re-render de `App` sin modificar el contexto.
    - Útil para ver qué componentes realmente dependen del contexto y cuáles son
      estables frente a cambios “locales”.

- Observa en cada tarjeta:
  - **Renders**: cuántas veces se ha renderizado ese componente.
  - **Tiempo (ms)**: cuánto tarda aproximadamente en hacer su trabajo durante
    el render.
  - El impacto de cada técnica (`useMemo`, `useCallback`, virtualización) sobre
    esos números frente al caso base.

---

## Ideas para extender el proyecto

- Añadir mediciones más precisas con el **Performance API** o con herramientas del navegador.
- Introducir más componentes que consuman el mismo contexto para ver cómo se propaga el coste de re-render.
- Explorar cómo la **priorización de tareas en Fiber** (interacciones urgentes vs. no urgentes) afecta la sensación de fluidez de la UI.
