import { motion as Motion } from 'framer-motion'
import { useReviewQueue } from '../context/useReviewQueue'

export function EmptyState() {
  const { clearFilters } = useReviewQueue()

  return (
    <Motion.div
      role="status"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/80 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900/50"
    >
      <div
        className="mb-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-4xl shadow-inner dark:bg-slate-800"
        aria-hidden
      >
        📭
      </div>
      <h2 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
        Nothing matches these filters
      </h2>
      <p className="mb-6 max-w-md text-sm text-slate-600 dark:text-slate-400">
        Adjust search or filters—or clear everything at once—to see signals in your
        queue again.
      </p>
      <button
        type="button"
        onClick={clearFilters}
        className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
      >
        Clear filters
      </button>
    </Motion.div>
  )
}
