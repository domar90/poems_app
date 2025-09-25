import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface AuthorsState {
  authors: string[];
  busqueda: string;
}

const initialState: AuthorsState = {
  authors: [],
    busqueda: "",
};

const listaAutoresSlice = createSlice({
  name: "listaAutores",
  initialState,
  reducers: {
    setAuthors: (state, action: PayloadAction<string[]>) => {
      state.authors = action.payload;
    },
    setBusqueda: (state, action: PayloadAction<string>) => {
      state.busqueda = action.payload;
    }
  },
});

export const { setAuthors, setBusqueda } = listaAutoresSlice.actions;
export default listaAutoresSlice.reducer;
