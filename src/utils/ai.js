/** @typedef {'high' | 'medium' | 'low'} Priority */

const HIGH_PATTERN = /\b(error|failed|payment)\b/i
const MEDIUM_PATTERN = /\b(delay|slow)\b/i

/**
 * Keyword-based priority suggestion (mock AI).
 * @param {string} text
 * @returns {Priority}
 */
export function suggestPriorityFromText(text) {
  const t = text || ''
  if (HIGH_PATTERN.test(t)) return 'high'
  if (MEDIUM_PATTERN.test(t)) return 'medium'
  return 'low'
}

/**
 * Generates a short summary from description (mock AI — extractive heuristic).
 * @param {string} description
 * @returns {string}
 */
export function generateMockAiSummary(description) {
  const d = (description || '').trim()
  if (!d) return 'No description available to summarize.'

  const sentences = d.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0)
  let excerpt = sentences.slice(0, 2).join(' ')
  if (excerpt.length < 40 && sentences[2]) excerpt = sentences.slice(0, 3).join(' ')

  if (excerpt.length > 220) excerpt = excerpt.slice(0, 217).trim() + '…'

  return `Summary: ${excerpt}`
}

/**
 * Simulates async AI generation with a delay.
 * @param {string} description
 * @param {number} [ms=450]
 */
export function fetchMockAiSummary(description, ms = 450) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateMockAiSummary(description))
    }, ms)
  })
}
