/** @type {Record<string, number>} */
const PRIORITY_ORDER = { high: 3, medium: 2, low: 1 }

/**
 * @param {import('../types/review.js').ReviewItem[]} items
 * @param {string} search
 * @param {string} statusFilter all | pending | reviewed
 * @param {string} priorityFilter all | high | medium | low
 * @param {string} sourceFilter all | Slack | Email | Support | Monitoring | User Report
 * @param {string} ownerFilter
 * @param {string[]} tagsFilter
 */
export function filterReviews(
  items,
  search,
  statusFilter,
  priorityFilter,
  sourceFilter,
  ownerFilter,
  tagsFilter,
) {
  const q = search.trim().toLowerCase()
  return items.filter((item) => {
    if (q) {
      const inTitle = item.title.toLowerCase().includes(q)
      const inSummary = item.summary.toLowerCase().includes(q)
      if (!inTitle && !inSummary) return false
    }
    if (statusFilter !== 'all' && item.status !== statusFilter) return false
    if (priorityFilter !== 'all' && item.priority !== priorityFilter) return false
    if (sourceFilter !== 'all' && item.source !== sourceFilter) return false
    if (ownerFilter && item.owner !== ownerFilter) return false
    if (tagsFilter.length > 0 && !tagsFilter.some(tag => item.tags.includes(tag))) return false
    return true
  })
}

/**
 * @param {import('../types/review.js').ReviewItem[]} items
 * @param {'date' | 'priority' | 'score'} sortBy
 */
export function sortReviews(items, sortBy) {
  const copy = [...items]
  if (sortBy === 'date') {
    copy.sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
  } else if (sortBy === 'priority') {
    copy.sort((a, b) => PRIORITY_ORDER[b.priority] - PRIORITY_ORDER[a.priority])
  } else if (sortBy === 'score') {
    copy.sort((a, b) => b.score - a.score)
  }
  return copy
}
