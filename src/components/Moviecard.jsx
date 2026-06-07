import React from 'react'

const movie={
    poster_path: "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    title: "The Dark Knight",
    release_date: "2008-07-16",
    vote_average: 8.5 
    
}

const Moviecard = () => {
  return (
    <div>
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className='w-full h-auto rounded-lg' />
        <h2 className='text-xl font-bold mt-2'>{movie.title}</h2>
        <p className='text-gray-600'>{movie.release_date}</p>
        <button></button>
    </div>

  )
}

export default Moviecard
