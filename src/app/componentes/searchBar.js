// componentes/SearchBar.jsx
'use client'
import { useState } from "react"
import { useRouter } from "next/navigation"   // ← importante

export default function SearchBar() {
  const [peli, setPeli] = useState("")
  const router = useRouter()

  const buscarPeli = (e) => {
    e.preventDefault()
    const query = peli.trim()
    
    if (query) {
      // Navega a /Catalogo?q=lo-que-escribio
      router.push(`/Catalogo?q=${encodeURIComponent(query)}`)
      // Opcional: limpiar el input después de buscar
      // setPeli("")
    }
  }

  return (
    <form onSubmit={buscarPeli} className="flex">
      <input
        placeholder="Ingresa la peli que buscas"
        value={peli}
        onChange={(e) => setPeli(e.target.value)}
        className="px-3 py-1.5 rounded-l text-white w-64"
      />
      <button 
        type="submit"
        className="bg-[#e50914] px-4 rounded-r hover:bg-red-800"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="white" className="bi bi-search" viewBox="0 0 16 16">
          <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
        </svg>
      </button>
    </form>
  )
}