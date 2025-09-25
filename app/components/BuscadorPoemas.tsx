import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setAuthors, setBusqueda } from "../store/SliceListaAutores";
import type { RootState } from "../store/store";
import VistaBusqueda from "./VistaBusqueda";
import { Link } from "react-router-dom";

const BuscadorPoemas = () => {
  const dispatch = useDispatch();

 
  const autores = useSelector((state: RootState) => state.listaAutores.authors);
  const busqueda = useSelector((state: RootState) => state.listaAutores.busqueda);
  // Fetch inicial de autores
  useEffect(() => {
    fetch("https://poetrydb.org/author")
      .then((res) => res.json())
      .then((data) => {
        dispatch(setAuthors(data.authors)); // Guardamos en Redux
      })
      .catch((err) => console.error("Error fetching authors:", err));
  }, [dispatch]);

  return (
    <>
      <h2>Buscador de Poemas</h2>
      <input
        type="text"
        placeholder="Buscar autor..."
        value={busqueda}
         onChange={(e) => dispatch(setBusqueda(e.target.value))}
      />
        <VistaBusqueda />
        <br />
      <ul>
        {autores
            .filter((autor) =>
            autor.toLowerCase().includes(busqueda.toLowerCase())
            )
            .map((autor) => (
            <li key={autor}>
                <Link to={`/author/${encodeURIComponent(autor)}`}>{autor}</Link>
            </li>
            ))}
      </ul>
    </>
  );
};

export default BuscadorPoemas;
