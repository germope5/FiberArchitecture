import React, { createContext, useState } from "react";

// Creamos el contexto
export const AppContext = createContext<any>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user] = useState({ name: "Max Verstappen" });
  const [counter, setCounter] = useState(0);

  // ERROR DE F1: Este objeto se crea de nuevo cada vez que counter cambia.
  // Es como si el chasis vibrara y soltara todos los tornillos.
  const value = {
    user,
    counter,
    setCounter
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}
