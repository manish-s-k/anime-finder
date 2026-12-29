
import { Link } from 'react-router-dom'
import { ChevronRight, Sparkles } from 'lucide-react'
import AnimeCard from './AnimeCard'

export default function AnimeSection({
  title,
  subtitle,
  animeList = [],
  onSelect,
  onToggleWatchlist,
  watchlist = [],
  viewAllLink = '/discover',
}) {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-12 lg:px-12">

      {/* Section heading */}
      <div className="mb-7 flex items-end justify-between gap-4">

        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-purple-400">
            <Sparkles size={14} />
            Anime Collection
          </div>

          <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-2 text-sm text-gray-400">
              {subtitle}
            </p>
          )}
        </div>

        <Link
          to={viewAllLink}
          className="flex shrink-0 items-center gap-1 text-sm font-semibold text-purple-400 transition hover:text-purple-300"
        >
          View All
          <ChevronRight size={17} />
        </Link>

      </div>

      {/* Anime grid */}
      {animeList.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
          {animeList.map((anime) => (
            <AnimeCard
              key={anime.id}
              anime={anime}
              onSelect={onSelect}
              onToggleWatchlist={onToggleWatchlist}
              isSaved={watchlist.some(
                (item) => item.id === anime.id
              )}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/[0.06] bg-[#15151d] px-6 py-12 text-center">
          <p className="text-gray-400">
            Anime will appear here once loaded.
          </p>
        </div>
      )}

    </section>
  )
}
