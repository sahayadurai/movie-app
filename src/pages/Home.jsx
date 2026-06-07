import React from 'react'

const Home = () => {
  return (
    <div className="p-4 pt-16"> 
      <input type="text" placeholder='Search for movies...' className='border-2 border-gray-700 bg-opacity-60 backdrop-blur-md text-white fixed top-16 bg-gray-800 left-1/2 transform -translate-x-1/2 rounded-lg p-2 w-3/4 md:w-1/2 mt-4' />
      <div className="movie-container"></div>
      <div className="pagination-container"></div>
    </div>
  )
}

export default Home
