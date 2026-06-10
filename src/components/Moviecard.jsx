import React, { useContext } from 'react'
import { FaRegHeart, FaHeart } from 'react-icons/fa'
import WatchListContext from '../context/WatchListContext'

const Moviecard = ({ movie }) => {
  const { watchList, toggleWatchList } = useContext(WatchListContext)
  const isInWatchList = watchList.some((item) => item.id === movie.id)

  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-md text-white relative">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="w-full h-80 object-contain rounded-md"
      />
      <h3 className="text-xl font-bold mt-4 text-white">{movie.title}</h3>
      <p className="text-gray-400">{movie.release_date}</p>
      <button
        type="button"
        onClick={() => toggleWatchList(movie)}
        className="absolute top-4 right-4 text-red-500 text-2xl focus:outline-none"
        aria-label={isInWatchList ? 'Remove from watch list' : 'Add to watch list'}
      >
        {isInWatchList ? <FaHeart /> : <FaRegHeart />}
      </button>
    </div>
  )
}

export default Moviecard
