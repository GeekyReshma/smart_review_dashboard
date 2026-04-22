const THEME_KEY = 'review-queue-theme'
const PREFS_KEY = 'review-queue-preferences'
const DENSITY_KEY = 'review_density_v1'

/** @typedef {{ search: string, status: string, priority: string, source: string, sort: string, owner: string, tags: string[] }} SavedPreferences */

/** @returns {'light' | 'dark'} */
export function loadTheme() {
  try {
    const t = localStorage.getItem(THEME_KEY)
    if (t === 'dark' || t === 'light') return t
  } catch {
    /* ignore */
  }
  return 'light'
}

/** @param {'light' | 'dark'} theme */
export function saveTheme(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    /* ignore */
  }
}

/** @returns {SavedPreferences} */
export function loadPreferences() {
  try {
    const raw = localStorage.getItem(PREFS_KEY)
    if (raw) {
      const p = JSON.parse(raw)
      return {
        search: typeof p.search === 'string' ? p.search : '',
        status: typeof p.status === 'string' ? p.status : 'all',
        priority: typeof p.priority === 'string' ? p.priority : 'all',
        source: typeof p.source === 'string' ? p.source : 'all',
        sort: typeof p.sort === 'string' ? p.sort : 'date',
        owner: typeof p.owner === 'string' ? p.owner : '',
        tags: Array.isArray(p.tags) ? p.tags : [],
      }
    }
  } catch {
    /* ignore */
  }
  return { search: '', status: 'all', priority: 'all', source: 'all', sort: 'date', owner: '', tags: [] }
}

/** @returns {'comfortable' | 'compact'} */
export function loadDensity() {
  try {
    const d = localStorage.getItem(DENSITY_KEY)
    if (d === 'compact' || d === 'comfortable') return d
  } catch {
    /* ignore */
  }
  return 'comfortable'
}

/** @param {SavedPreferences} prefs */
export function savePreferences(prefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs))
  } catch {
    /* ignore */
  }
}

/** @param {'comfortable' | 'compact'} density */
export function saveDensity(density) {
  try {
    localStorage.setItem(DENSITY_KEY, density)
  } catch {
    /* ignore */
  }
}

/** Apply theme class on document root (html). */
export function applyThemeClass(theme) {
  const root = document.documentElement
  if (theme === 'dark') root.classList.add('dark')
  else root.classList.remove('dark')
}
