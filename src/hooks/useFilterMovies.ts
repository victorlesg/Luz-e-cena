import { useEffect, useState } from "react"
import type { Movie } from "../types"

const useFilterMovies = (movies: Movie[]) => {
  const [serchTerm, setSearchTerm] = useState<string>("")
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>([])

  useEffect(() => {
    setFilteredMovies(movies)
  }, [movies])

  const handleSearch = () => {
    const filtered = movies.filter((movie) =>
      movie.titulo.toLowerCase().includes(serchTerm.toLowerCase())
    )
    setFilteredMovies(filtered)
  }

  return {
    serchTerm, setSearchTerm, filteredMovies, handleSearch
  }
}

export default useFilterMovies
