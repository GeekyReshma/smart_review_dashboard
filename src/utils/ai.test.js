import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  suggestPriorityFromText,
  generateMockAiSummary,
  fetchMockAiSummary,
} from './ai'

describe('suggestPriorityFromText', () => {
  it('returns high for error / failed / payment keywords', () => {
    expect(suggestPriorityFromText('The payment failed twice.')).toBe('high')
    expect(suggestPriorityFromText('Unhandled error in worker')).toBe('high')
  })

  it('returns medium for delay / slow', () => {
    expect(suggestPriorityFromText('There is a delay in shipping')).toBe('medium')
    expect(suggestPriorityFromText('Page load is slow')).toBe('medium')
  })

  it('returns low when no rule matches', () => {
    expect(suggestPriorityFromText('All good here.')).toBe('low')
  })

  it('high takes precedence over medium keywords', () => {
    expect(suggestPriorityFromText('Payment is slow')).toBe('high')
  })
})

describe('generateMockAiSummary', () => {
  it('returns fallback when empty', () => {
    expect(generateMockAiSummary('')).toBe('No description available to summarize.')
  })

  it('prefixes excerpt with Summary:', () => {
    const s = generateMockAiSummary('Hello world. Second sentence.')
    expect(s.startsWith('Summary:')).toBe(true)
    expect(s).toContain('Hello world')
  })
})

describe('fetchMockAiSummary', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('resolves after delay with generated summary', async () => {
    const p = fetchMockAiSummary('One. Two.', 100)
    await vi.advanceTimersByTimeAsync(100)
    const result = await p
    expect(result).toContain('Summary:')
  })
})
