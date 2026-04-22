const styles = {
  high: 'bg-red-100 text-red-800 ring-red-200 dark:bg-red-950/80 dark:text-red-200 dark:ring-red-800',
  medium:
    'bg-amber-100 text-amber-900 ring-amber-200 dark:bg-amber-950/80 dark:text-amber-100 dark:ring-amber-800',
  low: 'bg-emerald-100 text-emerald-800 ring-emerald-200 dark:bg-emerald-950/80 dark:text-emerald-200 dark:ring-emerald-800',
}

/**
 * @param {{ priority: 'high' | 'medium' | 'low', className?: string }} props
 */
export function PriorityBadge({ priority, className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${styles[priority]} ${className}`}
    >
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </span>
  )
}
