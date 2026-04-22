import { AnimatePresence, motion as Motion } from 'framer-motion'
import { useReviewQueue } from '../context/useReviewQueue'
import { ReviewCard } from './ReviewCard'

export function ReviewGrid() {
  const { filteredSorted, setSelectedId, lastSelectedCardRef, loading } =
    useReviewQueue()

  if (loading) return null

  return (
    <Motion.div
      layout
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    >
      <AnimatePresence mode="popLayout">
        {filteredSorted.map((item, index) => (
          <ReviewCard
            key={item.id}
            item={item}
            index={index}
            onSelect={(e) => {
              lastSelectedCardRef.current = e.currentTarget
              setSelectedId(item.id)
            }}
          />
        ))}
      </AnimatePresence>
    </Motion.div>
  )
}
