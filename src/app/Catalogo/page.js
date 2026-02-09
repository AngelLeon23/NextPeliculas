"use client"

import Producto from "../componentes/productos";
import { useState, useEffect } from "react";

function App() {

  const [rentas, setRentas] = useState(0);

useEffect(() => {
    const compras = localStorage.getItem("carrito");
    if (compras) {
    setRentas(parseInt(compras));
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("carrito", rentas);
  }, [rentas]);

  const catalogo = [
    { id: 1, nombre: "Los juegos del hambre", categoria: "Ciencia ficción", rating: 2, imagen: "/HG.jpg" },
    { id: 2, nombre: "Harry Potter", categoria: "Fantasía", rating: 4, imagen: "/HP.jpg" },
    { id: 3, nombre: "La familia del futuro", categoria: "Animada", rating: 5, imagen: "/LFDF.jpg" },
  ];

  const Rentadas = () => {
    setRentas(prev => prev + 1);
  };

return (
    <main className="max-w-[1200px] mx-auto p-5 bg-[#1a1a1a] text-white min-h-screen">
      <h1 className="text-[2.5em] text-center my-5 text-[#e50914] font-bold">
        NETFLIX 2
      </h1>

      <h2 className="text-center mb-6 text-lg">
        Películas rentadas: <span className="font-bold">{rentas}</span>
      </h2>

      <div className="grid justify-center gap-6 mt-8 [grid-template-columns:repeat(auto-fit,minmax(280px,280px))]">
        {catalogo.map(pr => (
          <Producto
            key={pr.id}
            nombre={pr.nombre}
            categoria={pr.categoria}
            rating={pr.rating}
            foto={pr.imagen}
            EnRenta={Rentadas}
          />
        ))}
      </div>
    </main>
  );
}


export default App;
