import { motion as Motion } from 'framer-motion'

/**
 * @param {{ onRetry: () => void }} props
 */
export function ErrorState({ onRetry }) {
  return (
    <Motion.div
      role="alert"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center rounded-2xl border border-red-200/80 bg-red-50/80 px-6 py-16 text-center dark:border-red-900/50 dark:bg-red-950/30"
    >
      <p className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
        Failed to load review queue
      </p>
      <p className="mb-6 max-w-md text-sm text-slate-600 dark:text-slate-400">
        Check your connection and try again. If the problem persists, the mock API may
        have simulated a failure—retries usually succeed.
      </p>
      <button
        type="button"
        onClick={onRetry}
        className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
      >
        Retry
      </button>
    </Motion.div>
  )
}
