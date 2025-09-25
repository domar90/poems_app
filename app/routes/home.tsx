import React from "react";
import { Link } from "react-router-dom";
import BuscadorPoemas from "~/components/BuscadorPoemas";

const Home = () => {
  return(
    <div className="poem">
      <h1 className="title">Bienvenidos al Home</h1>
      
      <br />

      <BuscadorPoemas />
      
      <br />

    </div>
  )
}

export default Home;