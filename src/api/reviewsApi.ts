export type ReviewStatus = 'pending' | 'reviewed'
export type ReviewPriority = 'high' | 'medium' | 'low'
export type ReviewSource = 'Slack' | 'Email' | 'Support' | 'Monitoring' | 'User Report'

export interface ReviewItem {
  id: string
  title: string
  summary: string
  description: string
  status: ReviewStatus
  priority: ReviewPriority
  source: ReviewSource
  owner: string | null
  tags: string[]
  createdAt: string
  score: number // 0–100
}

export async function getReviewItems(): Promise<ReviewItem[]> {
  const randomDelay = 400 + Math.random() * 300
  await new Promise((res) => setTimeout(res, randomDelay))

  if (Math.random() < 0.1) {
    throw new Error('Failed to load review queue')
  }

  const res = await fetch('/data/review-items.json')
  if (!res.ok) {
    throw new Error('Failed to load review queue')
  }

  const data = (await res.json()) as unknown
  if (!Array.isArray(data)) {
    throw new Error('Failed to load review queue')
  }
  return data as ReviewItem[]
}

