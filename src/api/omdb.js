const API_KEY = "fff0aefb"

export async function searchMovies(query) {
  try {
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
    )
    const data = await response.json()
    return data.Search || []
  } catch (error) {
    console.error("Error:", error)
    return []
  }
}