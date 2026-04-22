import { motion as Motion } from 'framer-motion'
import { ThemeToggle } from './ThemeToggle'
import { DensityToggle } from './DensityToggle'

export function Navbar({ onNewReview }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Motion.div
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-lg font-bold text-white shadow-lg shadow-violet-500/25"
            whileHover={{ scale: 1.04 }}
            transition={{ type: 'spring', stiffness: 440, damping: 26 }}
          >
            RQ
          </Motion.div>
          <div className="text-left">
            <h1 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-white">
              Review Queue Dashboard
            </h1>
            <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
              Triage faster with search, filters, and AI hints
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Motion.button
            type="button"
            onClick={onNewReview}
            className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-violet-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2"
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 440, damping: 26 }}
          >
            New Review
          </Motion.button>
          <div className="flex items-center gap-3">
          <DensityToggle />
          <ThemeToggle />
        </div>
        </div>
      </div>
    </header>
  )
}
