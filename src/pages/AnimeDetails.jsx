
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Star, Bookmark, Calendar, Play } from 'lucide-react'
import { getAnimeDetails } from '../services/anilist'

export default function AnimeDetails() {
  const { id } = useParams()

  const [anime, setAnime] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('anime_watchlist')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    let active = true

    async function loadDetails() {
      try {
        setLoading(true)
        setError('')

        const data = await getAnimeDetails(Number(id))

        if (active) setAnime(data)
      } catch (err) {
        if (active) setError(err.message || 'Unable to load anime details.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadDetails()

    return () => {
      active = false
    }
  }, [id])

  function toggleWatchlist() {
    setWatchlist((current) => {
      const exists = current.some((item) => item.id === anime.id)

      const updated = exists
        ? current.filter((item) => item.id !== anime.id)
        : [...current, anime]

      localStorage.setItem('anime_watchlist', JSON.stringify(updated))
      return updated
    })
  }

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#09090d] pt-20">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-purple-500/20 border-t-purple-500" />
      </main>
    )
  }

  if (error || !anime) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#09090d] px-6 pt-20 text-center">
        <h1 className="text-2xl font-bold text-white">Anime not found</h1>
        <p className="mt-3 text-gray-400">{error || 'This anime could not be found.'}</p>
        <Link to="/discover" className="mt-6 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white">
          Back to Discover
        </Link>
      </main>
    )
  }

  const title = anime.title?.english || anime.title?.romaji || anime.title?.native
  const saved = watchlist.some((item) => item.id === anime.id)
  const trailerAvailable = anime.trailer?.site === 'youtube' && anime.trailer?.id
  const description = anime.description?.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').trim()

  return (
    <main className="min-h-screen bg-[#09090d] pb-20 pt-24">
      <div className="relative min-h-[420px] overflow-hidden">
        {anime.bannerImage && (
          <img
            src={anime.bannerImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-[#09090d] via-[#09090d]/70 to-[#09090d]/30" />

        <div className="relative mx-auto max-w-[1440px] px-6 py-16 lg:px-12">
          <Link to="/discover" className="mb-10 inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white">
            <ArrowLeft size={18} /> Back to Discover
          </Link>

          <div className="flex flex-col gap-8 md:flex-row md:items-end">
            <img
              src={anime.coverImage?.large}
              alt={title}
              className="w-48 rounded-2xl border border-white/10 shadow-2xl"
            />

            <div className="max-w-3xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-purple-400">
                {anime.format || 'Anime'}
              </p>

              <h1 className="text-4xl font-black text-white sm:text-5xl">
                {title}
              </h1>

              {anime.title?.romaji && anime.title.english && (
                <p className="mt-2 text-gray-400">{anime.title.romaji}</p>
              )}

              <div className="mt-5 flex flex-wrap gap-4 text-sm text-gray-300">
                {anime.averageScore && (
                  <span className="flex items-center gap-2">
                    <Star size={16} className="fill-yellow-400 text-yellow-400" />
                    {(anime.averageScore / 10).toFixed(1)}/10
                  </span>
                )}

                <span>{anime.seasonYear || 'Year unknown'}</span>
                <span>{anime.episodes ? `${anime.episodes} episodes` : 'Episodes unknown'}</span>
                <span>{anime.status?.replaceAll('_', ' ')}</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {anime.genres?.map((genre) => (
                  <span key={genre} className="rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1.5 text-xs text-purple-300">
                    {genre}
                  </span>
                ))}
              </div>

              <button
                onClick={toggleWatchlist}
                className="mt-7 flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-500"
              >
                <Bookmark size={18} fill={saved ? 'currentColor' : 'none'} />
                {saved ? 'Remove from Watchlist' : 'Add to Watchlist'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
        {description && (
          <section className="mt-10 max-w-4xl">
            <h2 className="mb-4 text-2xl font-bold text-white">Synopsis</h2>
            <p className="whitespace-pre-line leading-8 text-gray-400">{description}</p>
          </section>
        )}

        {anime.studios?.nodes?.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-3 text-xl font-bold text-white">Studio</h2>
            <p className="text-gray-400">
              {anime.studios.nodes.map((studio) => studio.name).join(', ')}
            </p>
          </section>
        )}

        {trailerAvailable && (
          <section className="mt-12">
            <h2 className="mb-5 flex items-center gap-2 text-2xl font-bold text-white">
              <Play size={22} className="text-purple-400" />
              Official Trailer
            </h2>

            <div className="aspect-video max-w-4xl overflow-hidden rounded-2xl border border-white/10">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${anime.trailer.id}`}
                title={`${title} official trailer`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </section>
        )}

        <a
          href={`https://anilist.co/anime/${anime.id}`}
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-purple-400 hover:text-purple-300"
        >
          <Calendar size={17} /> View anime information on AniList
        </a>
      </div>
    </main>
  )
}
