import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[8
      bg-gradient-to-b from-slate-800 to-black text-white">
      <h1 className="text-6xl font-extrabold">MovieRent</h1>

      <p className="mt-4 text-xl">
        Las mejores peliculas a un clic de distancia
      </p>

      <button className="mt-8 bg-blue-600 px-6 py-3 rounded-full hover:bg-blue-500">
        Explorar ahora
      </button>
    </main>
  );
}
