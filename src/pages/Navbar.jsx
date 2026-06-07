import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-black text-white p-4 flex justify-between fixed top-0 w-full">
      <Link to="/" className="text-3xl font-bold">Movie App</Link>
      <Link to="/Watchlist" className="text-xl">Watch List</Link>
    </nav>
  )
}

export default Navbar
