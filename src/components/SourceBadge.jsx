const STYLES = {
  Slack:
    'bg-purple-100 text-purple-900 ring-purple-200 dark:bg-purple-950/80 dark:text-purple-100 dark:ring-purple-800',
  Email:
    'bg-sky-100 text-sky-900 ring-sky-200 dark:bg-sky-950/80 dark:text-sky-100 dark:ring-sky-800',
  Support:
    'bg-teal-100 text-teal-900 ring-teal-200 dark:bg-teal-950/80 dark:text-teal-100 dark:ring-teal-800',
  Monitoring:
    'bg-orange-100 text-orange-900 ring-orange-200 dark:bg-orange-950/80 dark:text-orange-100 dark:ring-orange-800',
  'User Report':
    'bg-rose-100 text-rose-900 ring-rose-200 dark:bg-rose-950/80 dark:text-rose-100 dark:ring-rose-800',
}

/**
 * @param {{ source: import('../types/review.js').ReviewSource, className?: string }} props
 */
export function SourceBadge({ source, className = '' }) {
  const style = STYLES[source] ?? STYLES.Support
  return (
    <span
      className={`inline-flex max-w-full truncate rounded-md px-2 py-0.5 text-[11px] font-semibold ring-1 ring-inset ${style} ${className}`}
      title="Origin of this signal"
    >
      {source}
    </span>
  )
}
