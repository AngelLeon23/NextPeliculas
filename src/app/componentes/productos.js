import ButtonComprar from "../componentes/Boton";
import Image from "next/image";

function Producto({ nombre, categoria, rating, foto, EnRenta }) {
  return (
    <div className="bg-[#2a2a2a] rounded-xl overflow-hidden shadow-lg shadow-black/30">
      
      <div className="w-full h-[500px] overflow-hidden">
        <Image
          src={foto}
          alt={`Imagen de ${nombre}`}
          width={500}
          height={500}
          className="w-full h-full object-cover"
        />
      </div>

      <div className={`p-5 text-white ${rating < 3 ? "bg-red-600" : ""}`}>
        <h3 className="text-[1.2em] mb-2">
          Película: {nombre}
        </h3>

        <p className="text-[#cccccc] mb-1">
          Categoría: {categoria}
        </p>

        <p className="text-[#cccccc] mb-4">
          Rating: {rating}
        </p>

        <ButtonComprar EnRenta={EnRenta} />
      </div>
    </div>
  );
}

export default Producto;
