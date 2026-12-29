
import { motion } from 'motion/react'
import { Play, Compass, Star, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import heroImage from '../assets/hero.png'

export default function Hero() {
  return (
    <section className="relative flex min-h-[680px] items-center overflow-hidden bg-[#09090d]">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Featured anime background"
          className="h-full w-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#09090d] via-[#09090d]/80 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#09090d] via-transparent to-[#09090d]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-12 pt-32 lg:px-12">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-purple-300">
            <Sparkles size={14} />
            Your Anime Universe
          </div>

          <h1 className="text-5xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Discover.
            <br />
            Experience.
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Anime.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-gray-300 sm:text-lg">
            Explore thousands of anime, discover unforgettable
            stories, watch trailers and find your next obsession.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <Star size={16} className="fill-yellow-400 text-yellow-400" />
              Discover top-rated anime
            </span>

            <span className="h-1 w-1 rounded-full bg-gray-500" />

            <span>Unlimited discoveries</span>
          </div>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/discover"
              className="flex items-center gap-2 rounded-xl bg-purple-600 px-7 py-4 font-bold text-white shadow-xl shadow-purple-600/25 transition hover:-translate-y-1 hover:bg-purple-500"
            >
              <Compass size={19} />
              Explore Anime
            </Link>

            <Link
              to="/discover"
              className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <Play size={18} />
              Watch Trailers
            </Link>
          </div>

        </motion.div>
      </div>

      {/* Decorative glow */}
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-40 w-96 rounded-full bg-purple-600/10 blur-[100px]" />

    </section>
  )
}
