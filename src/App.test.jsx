import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import App from './App'

describe('App', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('shows loading then the review queue', async () => {
    render(<App />)
    expect(screen.getByText(/fetching your review queue/i)).toBeInTheDocument()

    await waitFor(
      () => {
        expect(screen.getByText(/showing 35 of 35 reviews/i)).toBeInTheDocument()
      },
      { timeout: 4000 },
    )
  })
})
