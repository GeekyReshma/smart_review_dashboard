import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ReviewQueueProvider } from '../context/ReviewQueueContext'
import { EmptyState } from './EmptyState'

function renderWithProvider(ui) {
  return render(<ReviewQueueProvider>{ui}</ReviewQueueProvider>)
}

describe('EmptyState', () => {
  it('renders guidance and clear filters', async () => {
    const user = userEvent.setup()
    renderWithProvider(<EmptyState />)
    expect(
      screen.getByRole('heading', { name: /nothing matches these filters/i }),
    ).toBeInTheDocument()
    const btn = screen.getByRole('button', { name: /clear filters/i })
    await user.click(btn)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })
})
