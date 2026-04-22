import { useContext } from 'react'
import { ReviewQueueContext } from './queueContext'

export function useReviewQueue() {
  const ctx = useContext(ReviewQueueContext)
  if (!ctx) {
    throw new Error('useReviewQueue must be used within ReviewQueueProvider')
  }
  return ctx
}
