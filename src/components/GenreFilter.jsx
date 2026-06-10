import React from 'react'

const GenreFilter = ({ genreList, value, onChange }) => {
  return (
    <select
      className="bg-gray-800 text-white p-2 rounded-lg"
      value={value}
      onChange={onChange}
    >
      <option value="">All Genres</option>
      {genreList.map((genre) => (
        <option key={genre.id} value={genre.id}>
          {genre.name}
        </option>
      ))}
    </select>
  )
}

export default GenreFilter
