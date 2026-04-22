import { motion as Motion, useReducedMotion } from 'framer-motion'
import { useReviewQueue } from '../context/useReviewQueue'
import { PriorityBadge } from './PriorityBadge'
import { SourceBadge } from './SourceBadge'

/**
 * @param {{
 *   item: import('../types/review.js').ReviewItemState,
 *   onSelect: (e: any) => void,
 *   index: number,
 * }} props
 */
export function ReviewCard({ item, onSelect, index }) {
  const { density } = useReviewQueue()
  const snoozed = Boolean(item.snoozed)
  const escalated = Boolean(item.escalated)
  const ownerLabel = item.owner ?? 'Unassigned'
  const reducedMotion = useReducedMotion()

  return (
    <Motion.button
      type="button"
      layout
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
              duration: 0.38,
              delay: Math.min(index * 0.025, 0.45),
              ease: [0.22, 1, 0.36, 1],
            }
      }
      whileHover={reducedMotion ? undefined : { scale: 1.018, y: -3 }}
      className={`group relative flex w-full cursor-pointer flex-col rounded-2xl border bg-white ${density === 'compact' ? 'p-3' : 'p-4'} text-left shadow-md shadow-slate-200/50 outline-none transition-shadow hover:shadow-xl focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:transform-none dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30 dark:focus-visible:ring-offset-slate-950 ${
        escalated
          ? 'border-amber-400 ring-2 ring-amber-400/50 dark:border-amber-500 dark:ring-amber-500/40'
          : 'border-slate-200/80'
      } ${snoozed ? 'opacity-75' : ''}`}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect(e)
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Open review: ${item.title}`}
    >
      {snoozed && (
        <span className="absolute right-3 top-3 rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-indigo-800 dark:bg-indigo-950 dark:text-indigo-200">
          Snoozed
        </span>
      )}
      {escalated && (
        <span className="absolute left-3 top-3 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-900 dark:bg-amber-950 dark:text-amber-100">
          Escalated
        </span>
      )}
      <div className="mb-2 flex flex-wrap items-center gap-1.5 pr-14">
        <PriorityBadge priority={item.priority} />
        <span
          className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
            item.status === 'reviewed'
              ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              : 'bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200'
          }`}
        >
          {item.status === 'reviewed' ? 'Reviewed' : 'Pending'}
        </span>
        <SourceBadge source={item.source} />
      </div>
      <h2 className="mb-1 line-clamp-2 text-left text-sm font-semibold leading-snug text-slate-900 group-hover:text-violet-700 dark:text-white dark:group-hover:text-violet-300">
        {item.title}
      </h2>
      <p className="mb-3 line-clamp-2 text-left text-xs leading-relaxed text-slate-600 dark:text-slate-400">
        {item.summary}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <span className="min-w-0 truncate font-medium text-slate-700 dark:text-slate-300">
          {ownerLabel}
        </span>
        <span className="shrink-0 font-semibold tabular-nums text-slate-800 dark:text-slate-100" title="Confidence score calculated from signals">
          Score {Math.round(item.score)}
        </span>
      </div>
      <time
        className="mt-1 block text-left text-[10px] text-slate-400 dark:text-slate-500"
        dateTime={item.createdAt}
      >
        {new Date(item.createdAt).toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })}
      </time>
    </Motion.button>
  )
}
