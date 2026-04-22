import { motion as Motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { DetailPanel } from '../components/DetailPanel'
import { EmptyState } from '../components/EmptyState'
import { ErrorState } from '../components/ErrorState'
import { FiltersBar } from '../components/FiltersBar'
import { Navbar } from '../components/Navbar'
import { ReviewGrid } from '../components/ReviewGrid'
import { SkeletonGrid } from '../components/SkeletonGrid'
import { CreateReviewModal } from '../components/CreateReviewModal'
import { useReviewQueue } from '../context/useReviewQueue'
import { useSearchShortcut } from '../hooks/useSearchShortcut'

export function DashboardPage() {
  const {
    loading,
    loadError,
    refetch,
    filteredSorted,
    items,
    searchInputRef,
    createItem,
    updateItem,
  } = useReviewQueue()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [editData, setEditData] = useState(null)
  const [toast, setToast] = useState(null)

  const handleCreate = async (item) => {
    await createItem(item)
    setToast('Review created successfully!')
    setTimeout(() => setToast(null), 3000)
  }

  const handleUpdate = async (id, updates) => {
    await updateItem(id, updates)
    setToast('Review updated successfully!')
    setTimeout(() => setToast(null), 3000)
    setIsEditModalOpen(false)
    setEditData(null)
  }

  const handleEdit = (item) => {
    setEditData(item)
    setIsEditModalOpen(true)
  }

  useSearchShortcut(searchInputRef)
  const reducedMotion = useReducedMotion()

  const showEmpty =
    !loading && !loadError && items.length > 0 && filteredSorted.length === 0

  if (loadError) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <main className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
          <div className="w-full max-w-lg">
            <ErrorState onRetry={refetch} />
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Navbar onNewReview={() => setIsModalOpen(true)} />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
          }
          className="mb-8 motion-reduce:transition-none"
        >
          <p
            className="mb-6 text-sm text-slate-600 dark:text-slate-400"
            aria-live="polite"
          >
            {loading
              ? 'Fetching your review queue…'
              : `Showing ${filteredSorted.length} of ${items.length} reviews`}
          </p>
          <FiltersBar />
        </Motion.div>

        {loading && <SkeletonGrid />}
        {showEmpty && <EmptyState />}
        {!loading && !showEmpty && <ReviewGrid />}
      </main>
      <DetailPanel onEdit={handleEdit} />
      <CreateReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreate}
      />
      <CreateReviewModal
        isOpen={isEditModalOpen}
        onClose={() => { setIsEditModalOpen(false); setEditData(null); }}
        onUpdate={handleUpdate}
        initialData={editData}
      />
      {toast && (
        <div className="fixed bottom-4 right-4 rounded-lg bg-green-600 px-4 py-2 text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  )
}
