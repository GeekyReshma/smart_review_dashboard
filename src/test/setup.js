import '@testing-library/jest-dom/vitest'
import { vi } from 'vitest'

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.ResizeObserver = ResizeObserverMock

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  configurable: true,
  value: (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {
      return false
    },
  }),
})

function buildMockReviews() {
  return Array.from({ length: 35 }, (_, i) => ({
    id: `sig-${String(i + 1).padStart(3, '0')}`,
    title: 'Mock item',
    summary: 'Summary line',
    description: 'Description text for testing.',
    status: i % 2 === 0 ? 'pending' : 'reviewed',
    priority: 'medium',
    source: 'Slack',
    owner: 'Test Owner',
    tags: ['tag'],
    createdAt: '2026-01-01T00:00:00.000Z',
    score: 50,
  }))
}

vi.mock('../api/reviewsApi.ts', () => ({
  getReviewItems: vi.fn(() => Promise.resolve(buildMockReviews())),
}))
