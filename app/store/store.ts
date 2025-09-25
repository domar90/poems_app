import { configureStore } from "@reduxjs/toolkit";
import listaAutoresReducer from "./SliceListaAutores";

export const store = configureStore({
  reducer: {
    listaAutores: listaAutoresReducer, // clave en el estado global
  },
});

// Tipos para TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
