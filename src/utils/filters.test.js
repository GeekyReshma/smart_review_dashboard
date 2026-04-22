import { describe, it, expect } from 'vitest'
import { filterReviews, sortReviews } from './filters'

const sample = [
  {
    id: 'a',
    title: 'Alpha payment issue',
    summary: 'Payment failed for user',
    status: 'pending',
    priority: 'high',
    source: 'Slack',
    owner: 'A',
    tags: [],
    createdAt: '2026-01-02T00:00:00.000Z',
    score: 3,
  },
  {
    id: 'b',
    title: 'Beta feature',
    summary: 'Nice to have',
    status: 'reviewed',
    priority: 'low',
    source: 'Email',
    owner: 'B',
    tags: [],
    createdAt: '2026-01-10T00:00:00.000Z',
    score: 5,
  },
  {
    id: 'c',
    title: 'Gamma',
    summary: 'Slow response time',
    status: 'pending',
    priority: 'medium',
    source: 'Monitoring',
    owner: null,
    tags: [],
    createdAt: '2026-01-05T00:00:00.000Z',
    score: 4,
  },
]

describe('filterReviews', () => {
  it('matches title (case-insensitive)', () => {
    const r = filterReviews(sample, 'alpha', 'all', 'all', 'all', '', [])
    expect(r).toHaveLength(1)
    expect(r[0].id).toBe('a')
  })

  it('matches summary', () => {
    const r = filterReviews(sample, 'slow', 'all', 'all', 'all', '', [])
    expect(r.map((x) => x.id)).toEqual(['c'])
  })

  it('filters by status', () => {
    const r = filterReviews(sample, '', 'pending', 'all', 'all', '', [])
    expect(r.map((x) => x.id).sort()).toEqual(['a', 'c'])
  })

  it('filters by priority', () => {
    const r = filterReviews(sample, '', 'all', 'low', 'all', '', [])
    expect(r.map((x) => x.id)).toEqual(['b'])
  })

  it('filters by source', () => {
    const r = filterReviews(sample, '', 'all', 'all', 'Email', '', [])
    expect(r.map((x) => x.id)).toEqual(['b'])
  })
})

describe('sortReviews', () => {
  it('sorts by date descending', () => {
    const r = sortReviews(sample, 'date')
    expect(r.map((x) => x.id)).toEqual(['b', 'c', 'a'])
  })

  it('sorts by priority (high first)', () => {
    const r = sortReviews(sample, 'priority')
    expect(r.map((x) => x.priority)).toEqual(['high', 'medium', 'low'])
  })

  it('sorts by score descending', () => {
    const r = sortReviews(sample, 'score')
    expect(r.map((x) => x.id)).toEqual(['b', 'c', 'a'])
  })
})
