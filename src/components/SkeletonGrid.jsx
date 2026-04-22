import { motion as Motion } from 'framer-motion'

function SkeletonCard() {
  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-3 flex gap-2">
        <div className="h-6 w-16 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
        <div className="h-6 w-20 animate-pulse rounded-full bg-slate-200 dark:bg-slate-800" />
      </div>
      <div className="mb-2 h-5 w-3/4 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mb-2 h-4 w-full animate-pulse rounded bg-slate-100 dark:bg-slate-800/80" />
      <div className="mb-4 h-4 w-5/6 animate-pulse rounded bg-slate-100 dark:bg-slate-800/80" />
      <div className="flex gap-2">
        <div className="h-5 w-14 animate-pulse rounded bg-slate-100 dark:bg-slate-800/80" />
        <div className="h-5 w-14 animate-pulse rounded bg-slate-100 dark:bg-slate-800/80" />
      </div>
      <div className="mt-4 flex justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
        <div className="h-3 w-24 animate-pulse rounded bg-slate-100 dark:bg-slate-800/80" />
        <div className="h-3 w-12 animate-pulse rounded bg-slate-100 dark:bg-slate-800/80" />
      </div>
    </div>
  )
}

export function SkeletonGrid() {
  return (
    <Motion.div
      initial={{ opacity: 0.55 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      {Array.from({ length: 9 }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </Motion.div>
  )
}
