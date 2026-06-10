import React , { useState, useEffect } from 'react'
import Moviecard from '../components/Moviecard'
const Home = () => {
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const apiKey = 'ddb6cc9030abce7f02d4b229de58ac5a'

  useEffect(() => {
    setLoading(true)
    setError(null)

    const base = search
      ? `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(search)}&language=en-US&page=${page}`
      : `https://api.themoviedb.org/3/movie/popular?language=en-US&page=${page}`
    const url = `${base}&api_key=${apiKey}`

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`TMDB request failed: ${res.status}`)
        }
        return res.json()
      })
      .then((data) => {
        setMovies(data.results || [])
      })
      .catch((err) => {
        console.error(err)
        setError('Failed to load movies. Please check your API key and network connection.')
        setMovies([])
      })
      .finally(() => setLoading(false))
  }, [page, search])

  return (
    <div className="p-4 pt-16">
      <input
        type="text"
        placeholder="Search for movies..."
        className="border-2 border-gray-700 bg-opacity-60 backdrop-blur-md text-white fixed top-16 bg-gray-800 left-1/2 transform -translate-x-1/2 z-10 rounded-lg p-2 w-3/4 md:w-1/2 mt-4"
        onChange={(e) => setSearch(e.target.value)}
      />
      {error && <div className="mt-28 p-4 bg-red-500 text-white rounded-lg">{error}</div>}
      <div className="movie-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-20">
        {loading ? (
          <div className="col-span-full text-center text-white">Loading movies...</div>
        ) : (
          (movies || []).map((movie) => <Moviecard key={movie.id} movie={movie} />)
        )}
      </div>
      <div className="pagination-container flex justify-between mt-8">
        <button
          className="px-4 py-2 bg-gray-700 text-white rounded-lg"
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
        >
          Previous
        </button>
        <button
          className="px-4 py-2 bg-gray-700 text-white rounded-lg ml-2"
          onClick={() => setPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default Home
