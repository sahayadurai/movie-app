import { createContext, useState, useEffect } from 'react'

const WatchListContext = createContext()

export const WatchListProvider = ({ children }) => {
  const [watchList, setWatchList] = useState([])
  const [genreList, setGenreList] = useState([])

  useEffect(() => {
    const apiKey = 'ddb6cc9030abce7f02d4b229de58ac5a'
    const url = `https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}&language=en-US`

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Genre fetch failed: ${res.status}`)
        }
        return res.json()
      })
      .then((data) => setGenreList(data.genres || []))
      .catch((err) => {
        console.error(err)
        setGenreList([])
      })
  }, [])

  const toggleWatchList = (movie) => {
    const index = watchList.findIndex((item) => item.id === movie.id)
    if (index === -1) {
      setWatchList([...watchList, movie])
    } else {
      setWatchList(watchList.filter((item) => item.id !== movie.id))
    }
  }

  return (
    <WatchListContext.Provider value={{ watchList, toggleWatchList, genreList }}>
      {children}
    </WatchListContext.Provider>
  )
}

export default WatchListContext
