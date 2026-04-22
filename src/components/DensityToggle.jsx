import { motion as Motion } from 'framer-motion'
import { useReviewQueue } from '../context/useReviewQueue'

export function DensityToggle() {
  const { density, toggleDensity } = useReviewQueue()
  const isCompact = density === 'compact'

  return (
    <button
      type="button"
      onClick={toggleDensity}
      className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
      aria-label={isCompact ? 'Switch to comfortable mode' : 'Switch to compact mode'}
      aria-pressed={isCompact}
    >
      <Motion.span
        key={isCompact ? 'compact' : 'comfortable'}
        initial={{ rotate: -45, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="text-lg leading-none"
      >
        {isCompact ? '⬜' : '⬛'}
      </Motion.span>
      <span className="sr-only sm:not-sr-only">
        {isCompact ? 'Compact' : 'Comfortable'}
      </span>
    </button>
  )
}