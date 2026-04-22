import { useEffect } from 'react'

const SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

/**
 * @param {React.RefObject<HTMLElement | null>} containerRef
 * @param {boolean} active
 */
export function useFocusTrap(containerRef, active) {
  useEffect(() => {
    if (!active) return
    const node = containerRef.current
    if (!node) return

    const getFocusable = () =>
      Array.from(node.querySelectorAll(SELECTOR)).filter(
        (el) =>
          el instanceof HTMLElement &&
          !el.hasAttribute('disabled') &&
          el.tabIndex !== -1 &&
          !el.getAttribute('aria-hidden'),
      )

    const focusable = getFocusable()
    const first = focusable[0]
    const last = focusable[focusable.length - 1]

    const prevActive = document.activeElement
    first?.focus()

    const onKeyDown = (e) => {
      if (e.key !== 'Tab') return
      if (focusable.length === 0) return

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        }
      } else if (document.activeElement === last) {
        e.preventDefault()
        first?.focus()
      }
    }

    node.addEventListener('keydown', onKeyDown)
    return () => {
      node.removeEventListener('keydown', onKeyDown)
      if (prevActive instanceof HTMLElement && node.contains(prevActive)) {
        prevActive.focus()
      }
    }
  }, [active, containerRef])
}
