
import { motion } from 'motion/react'
import { Star, Bookmark, Play } from 'lucide-react'

export default function AnimeCard({
  anime,
  onSelect,
  onToggleWatchlist,
  isSaved = false,
}) {
  const title =
    anime.title?.english ||
    anime.title?.romaji ||
    anime.title?.native ||
    'Unknown Anime'

  const poster = anime.coverImage?.large || anime.coverImage?.medium

  const rating = anime.averageScore
    ? (anime.averageScore / 10).toFixed(1)
    : 'N/A'

  return (
    <motion.article
      whileHover={{ y: -7 }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-[#15151d] shadow-lg shadow-black/20"
    >
      {/* Poster */}
      <div
        className="relative aspect-[3/4] cursor-pointer overflow-hidden"
        onClick={() => onSelect?.(anime)}
      >
        {poster ? (
          <motion.img
            src={poster}
            alt={title}
            loading="lazy"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.4 }}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-[#252532] text-gray-500">
            No Poster
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20" />

        {/* Rating */}
        <div className="absolute left-3 top-3 flex items-center gap-1 rounded-lg bg-black/65 px-2.5 py-1.5 text-xs font-bold text-white backdrop-blur-md">
          <Star size={13} className="fill-yellow-400 text-yellow-400" />
          {rating}
        </div>

        {/* Watchlist */}
        <button
          onClick={(event) => {
            event.stopPropagation()
            onToggleWatchlist?.(anime)
          }}
          aria-label={isSaved ? 'Remove from watchlist' : 'Add to watchlist'}
          className={`absolute right-3 top-3 rounded-lg p-2 backdrop-blur-md transition ${
            isSaved
              ? 'bg-purple-600 text-white'
              : 'bg-black/65 text-white hover:bg-purple-600'
          }`}
        >
          <Bookmark
            size={17}
            fill={isSaved ? 'currentColor' : 'none'}
          />
        </button>

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-600 text-white shadow-xl shadow-purple-600/40">
            <Play size={21} fill="currentColor" />
          </div>
        </div>

        {/* Format */}
        <div className="absolute bottom-3 left-3 rounded-md bg-purple-600/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
          {anime.format || 'ANIME'}
        </div>
      </div>

      {/* Information */}
      <div className="p-4">
        <h3
          title={title}
          onClick={() => onSelect?.(anime)}
          className="cursor-pointer truncate text-sm font-bold text-white transition hover:text-purple-400"
        >
          {title}
        </h3>

        <div className="mt-2 flex items-center justify-between text-xs text-gray-400">
          <span>{anime.seasonYear || 'Unknown year'}</span>

          <span>
            {anime.episodes
              ? `${anime.episodes} Episodes`
              : 'Episodes unknown'}
          </span>
        </div>
      </div>
    </motion.article>
  )
}
