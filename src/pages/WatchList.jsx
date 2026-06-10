import React, { useContext, useState } from 'react'
import GenreFilter from '../components/GenreFilter'
import Moviecard from '../components/Moviecard'
import WatchListContext from '../context/WatchListContext'

const WatchList = () => {
  const { watchList, genreList } = useContext(WatchListContext)
  const [search, setSearch] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('')

  const filteredMovies = watchList.filter((movie) => {
    const titleMatch = movie.title?.toLowerCase().includes(search.toLowerCase())
    const genreMatch =
      selectedGenre === '' ||
      (movie.genre_ids || []).includes(Number(selectedGenre))
    return titleMatch && genreMatch
  })

  return (
    <div className="p-4 pt-16 mt-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
        <input
          type="text"
          placeholder="Search your watch list..."
          className="border-2 border-gray-700 bg-opacity-60 backdrop-blur-md text-white bg-gray-800 rounded-lg p-2 w-full md:w-1/2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <GenreFilter
          genreList={genreList}
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
        />
      </div>

      <div className="movie-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie) => (
            <Moviecard key={movie.id} movie={movie} />
          ))
        ) : (
          <div className="col-span-full text-center text-white py-16">
            {watchList.length === 0
              ? 'Your watch list is empty.'
              : 'No movies match your current filters.'}
          </div>
        )}
      </div>
    </div>
  )
}

export default WatchList
