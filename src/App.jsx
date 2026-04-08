import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Movie from "./pages/Movie"

function App() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<Movie />} />
      </Routes>
    </main>
  )
}

export default App