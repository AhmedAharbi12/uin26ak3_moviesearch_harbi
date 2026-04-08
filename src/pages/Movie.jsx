import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

export default function Movie() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)

  const API_KEY = "fff0aefb"

  useEffect(() => {
    fetchMovie()
  }, [id])

  async function fetchMovie() {
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
      )
      const data = await response.json()
      setMovie(data)
    } catch (error) {
      console.error("Error:", error)
    }
  }

  if (!movie) return <p>Loading...</p>

if (movie.Response === "False") {
  return <p>Movie not found</p>
}
      
  


  return (
    <main>
      <h1>{movie.Title}</h1>
      <p>{movie.Year}</p>

      {movie.Poster !== "N/A" ? (
        <img src={movie.Poster} alt={movie.Title} />
      ) : (
        <p>No image available</p>
      )}
    </main>
  )
}