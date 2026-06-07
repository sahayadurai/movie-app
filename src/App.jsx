import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './pages/Navbar'
import Home from './pages/Home'
import WatchList from './pages/WatchList'


function App() {


  return (

    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Watchlist" element={<WatchList />} />
      </Routes>

    </BrowserRouter>

  )
}

export default App
