
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, X, Compass } from 'lucide-react'
import AnimeCard from '../components/AnimeCard'
import { searchAnime } from '../services/anilist'

export default function Discover() {
  const navigate = useNavigate()

  const [search, setSearch] = useState('')
  const [animeList, setAnimeList] = useState([])
  const [page, setPage] = useState(1)
  const [hasNextPage, setHasNextPage] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anime_watchlist')) || []
    } catch {
      return []
    }
  })

  async function handleSearch(event) {
    event.preventDefault()

    const query = search.trim()

    if (!query) return

    setLoading(true)
    setError('')
    setSearched(true)
    setPage(1)

    try {
      const result = await searchAnime(query, 1)

      setAnimeList(result.anime)
      setHasNextPage(result.pageInfo.hasNextPage)
    } catch (err) {
      setError(err.message || 'Search failed. Please try again.')
      setAnimeList([])
    } finally {
      setLoading(false)
    }
  }

  async function loadPage(nextPage) {
    setLoading(true)
    setError('')

    try {
      const result = await searchAnime(search.trim(), nextPage)

      setAnimeList(result.anime)
      setPage(nextPage)
      setHasNextPage(result.pageInfo.hasNextPage)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err) {
      setError(err.message || 'Unable to load this page.')
    } finally {
      setLoading(false)
    }
  }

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

  return (
    <main className="min-h-screen bg-[#09090d] px-6 pb-20 pt-32 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-purple-400">
            <Compass size={15} />
            Explore the collection
          </div>

          <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Discover Anime<span className="text-purple-500">.</span>
          </h1>

          <p className="mt-3 max-w-xl text-gray-400">
            Search thousands of anime and find your next favourite story.
          </p>
        </div>

        <form onSubmit={handleSearch} className="mb-10 flex max-w-3xl gap-3">
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-[#15151d] px-4 transition focus-within:border-purple-500/60">
            <Search size={20} className="shrink-0 text-gray-500" />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search anime by name..."
              className="h-14 w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="text-gray-500 hover:text-white"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || !search.trim()}
            className="rounded-xl bg-purple-600 px-6 font-bold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Search
          </button>
        </form>

        {error && (
          <p className="mb-6 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </p>
        )}

        {loading ? (
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-purple-500/20 border-t-purple-500" />
              <p className="mt-4 text-sm text-gray-400">
                Searching anime...
              </p>
            </div>
          </div>
        ) : animeList.length > 0 ? (
          <>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                Search Results
              </h2>
              <span className="text-sm text-gray-500">
                Page {page}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {animeList.map((anime) => (
                <AnimeCard
                  key={anime.id}
                  anime={anime}
                  onSelect={(item) => navigate(`/anime/${item.id}`)}
                  onToggleWatchlist={toggleWatchlist}
                  isSaved={watchlist.some((item) => item.id === anime.id)}
                />
              ))}
            </div>

            <div className="mt-12 flex items-center justify-center gap-4">
              <button
                onClick={() => loadPage(page - 1)}
                disabled={page === 1 || loading}
                className="rounded-lg border border-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 disabled:opacity-30"
              >
                Previous
              </button>

              <button
                onClick={() => loadPage(page + 1)}
                disabled={!hasNextPage || loading}
                className="rounded-lg bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500 disabled:opacity-30"
              >
                Next
              </button>
            </div>
          </>
        ) : searched && !error ? (
          <div className="rounded-2xl border border-white/[0.06] bg-[#15151d] px-6 py-16 text-center">
            <Search size={36} className="mx-auto mb-4 text-gray-600" />
            <h2 className="text-xl font-bold text-white">No anime found</h2>
            <p className="mt-2 text-sm text-gray-400">
              Try another anime title.
            </p>
          </div>
        ) : (
          <div className="rounded-2xl border border-white/[0.06] bg-[#15151d] px-6 py-16 text-center">
            <Compass size={36} className="mx-auto mb-4 text-purple-400" />
            <h2 className="text-xl font-bold text-white">
              Your next discovery awaits
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              Enter an anime name above to get started.
            </p>
          </div>
        )}
      </div>
    </main>
  )
}
