import { motion as Motion } from 'framer-motion'
import { useReviewQueue } from '../context/useReviewQueue'

export function ThemeToggle() {
  const { theme, toggleTheme } = useReviewQueue()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
    >
      <Motion.span
        key={isDark ? 'dark' : 'light'}
        initial={{ rotate: -45, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
        className="text-base leading-none"
        aria-hidden
      >
        {isDark ? '🌙' : '☀️'}
      </Motion.span>
      <span>{isDark ? 'Dark' : 'Light'}</span>
    </button>
  )
}
