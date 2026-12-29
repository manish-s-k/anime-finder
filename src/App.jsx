
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Discover from './pages/Discover'
import Watchlist from './pages/Watchlist'
import AnimeDetails from './pages/AnimeDetails'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#09090d]">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/anime/:id" element={<AnimeDetails />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
