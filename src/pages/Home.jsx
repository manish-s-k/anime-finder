
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Hero from '../components/Hero'
import AnimeSection from '../components/AnimeSection'
import {
  getTrendingAnime,
  getPopularAnime,
} from '../services/anilist'

export default function Home() {
  const navigate = useNavigate()

  const [trending, setTrending] = useState([])
  const [popular, setPopular] = useState([])
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anime_watchlist')) || []
    } catch {
      return []
    }
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadAnime() {
      try {
        setLoading(true)
        setError('')

        const [trendingData, popularData] = await Promise.all([
          getTrendingAnime(),
          getPopularAnime(),
        ])

        if (active) {
          setTrending(trendingData)
          setPopular(popularData)
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load anime.')
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadAnime()

    return () => {
      active = false
    }
  }, [])

  function toggleWatchlist(anime) {
    setWatchlist((current) => {
      const exists = current.some((item) => item.id === anime.id)

      const updated = exists
        ? current.filter((item) => item.id !== anime.id)
        : [...current, anime]

      localStorage.setItem('anime_watchlist', JSON.stringify(updated))

      return updated
    })
  }

  function handleSelect(anime) {
    navigate(`/anime/${anime.id}`)
  }

  return (
    <main className="min-h-screen bg-[#09090d]">
      <Hero />

      {error && (
        <div className="mx-auto max-w-[1440px] px-6 pt-8 text-center text-sm text-red-400 lg:px-12">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-[300px] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-purple-500/20 border-t-purple-500" />
            <p className="mt-4 text-sm text-gray-400">
              Loading your anime universe...
            </p>
          </div>
        </div>
      ) : (
        <>
          <AnimeSection
            title="Trending Now"
            subtitle="The anime everyone is talking about."
            animeList={trending}
            onSelect={handleSelect}
            onToggleWatchlist={toggleWatchlist}
            watchlist={watchlist}
          />

          <AnimeSection
            title="Popular Anime"
            subtitle="Fan favourites worth discovering."
            animeList={popular}
            onSelect={handleSelect}
            onToggleWatchlist={toggleWatchlist}
            watchlist={watchlist}
          />
        </>
      )}

      <footer className="border-t border-white/[0.06] px-6 py-8 text-center text-sm text-gray-500">
        Anime Finder · Discover your next favourite story.
      </footer>
    </main>
  )
}
