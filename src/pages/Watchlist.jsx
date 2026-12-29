
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bookmark, Compass } from 'lucide-react'
import AnimeCard from '../components/AnimeCard'

export default function Watchlist() {
  const navigate = useNavigate()

  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anime_watchlist')) || []
    } catch {
      return []
    }
  })

  function toggleWatchlist(anime) {
    setWatchlist((current) => {
      const updated = current.filter((item) => item.id !== anime.id)

      localStorage.setItem('anime_watchlist', JSON.stringify(updated))

      return updated
    })
  }

  return (
    <main className="min-h-screen bg-[#09090d] px-6 pb-20 pt-32 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-purple-400">
            <Bookmark size={15} />
            Your personal collection
          </div>

          <h1 className="text-4xl font-black text-white sm:text-5xl">
            My Watchlist<span className="text-purple-500">.</span>
          </h1>

          <p className="mt-3 text-gray-400">
            All the anime you've saved in one place.
          </p>
        </div>

        {watchlist.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {watchlist.map((anime) => (
              <AnimeCard
                key={anime.id}
                anime={anime}
                onSelect={(item) => navigate(`/anime/${item.id}`)}
                onToggleWatchlist={toggleWatchlist}
                isSaved
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/[0.06] bg-[#15151d] px-6 py-16 text-center">
            <Bookmark size={38} className="mx-auto mb-4 text-purple-400" />

            <h2 className="text-xl font-bold text-white">
              Your watchlist is empty
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Save anime you want to explore later.
            </p>

            <button
              onClick={() => navigate('/discover')}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-500"
            >
              <Compass size={18} />
              Discover Anime
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
