import { useSelector } from "react-redux";
import type { RootState } from "../store/store";


const VistaBusqueda = () => {
  // Leemos el estado global de Redux
  const busqueda = useSelector(
    (state: RootState) => state.listaAutores.busqueda
  );

  return (
    <div>
      <h3>Vista en tiempo real</h3>
      <p>Texto buscado: <strong>{busqueda}</strong></p>
    </div>
  );
};

export default VistaBusqueda;
