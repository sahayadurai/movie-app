import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import WatchListContext from '../context/WatchListContext'

const Navbar = () => {
  const { watchList } = useContext(WatchListContext)

  return (
    <nav className="bg-gray-800 text-white p-4 justify-between w-full fixed top-0 left-0 flex items-center z-20">
      <Link to="/" className="text-3xl font-bold">Movie App</Link>
      <Link to="/Watchlist" className="text-xl">
        Watch List ({watchList.length})
      </Link>
    </nav>
  )
}

export default Navbar
