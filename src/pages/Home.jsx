import { useState, useEffect } from "react"
import MovieList from "../components/MovieList"

export default function Home() {
  const [movies, setMovies] = useState([])
  const [search, setSearch] = useState("")

  const API_KEY = "fff0aefb"

  useEffect(() => {
    fetchBondMovies()
  }, [])

  async function fetchBondMovies() {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=james+bond`
    )

    const data = await response.json()

    if (data.Search) {
      setMovies(data.Search)
    }
  }

  async function handleSearch(e) {
    const value = e.target.value
    setSearch(value)

    if (value.length >= 3) {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${value}`
      )

      const data = await response.json()

      if (data.Search) {
        setMovies(data.Search)
      }
    }
  }

  return (
    <section>
      <header>
        <h1>Movie Search</h1>
      </header>

      <section>
        <input
          type="text"
          placeholder="Search movies..."
          value={search}
          onChange={handleSearch}
        />
      </section>

      <MovieList movies={movies} />
    </section>
  )
}