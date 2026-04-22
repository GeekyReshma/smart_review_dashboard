import { useEffect } from 'react'

/**
 * Cmd+K / Ctrl+K focuses the search input (Signal Board “thoughtful extra”).
 * @param {React.RefObject<HTMLInputElement | null>} searchInputRef
 */
export function useSearchShortcut(searchInputRef) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        const el = searchInputRef.current
        el?.focus()
        // Select existing text for faster iteration.
        if (el && typeof el.select === 'function') el.select()
      }
    }
    // Use capture so we can preventDefault before browser/UI handlers.
    document.addEventListener('keydown', onKeyDown, { capture: true })
    return () => document.removeEventListener('keydown', onKeyDown, { capture: true })
  }, [searchInputRef])
}
