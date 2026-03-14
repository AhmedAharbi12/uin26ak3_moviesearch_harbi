import { Link } from "react-router-dom"

export default function MovieCard({ movie }) {

  const slug = movie.Title.replaceAll(" ", "-")

  return (
    <article>
      <Link to={`/${slug}`}>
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