import { Link } from "react-router-dom"

export default function MovieCard({ movie }) {
  const id = movie.imdbID

  return (
    <article>
      <Link to={`/movie/${id}`}>
        <header>
          <h2>{movie.Title}</h2>
        </header>

        {movie.Poster !== "N/A" ? (
          <img src={movie.Poster} alt={movie.Title} />
        ) : (
          <p>No image available</p>
        )}

        <p>{movie.Year}</p>
      </Link>
    </article>
  )
}