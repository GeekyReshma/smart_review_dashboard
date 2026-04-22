import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { useReviewQueue } from '../context/useReviewQueue'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { fetchMockAiSummary, suggestPriorityFromText } from '../utils/ai'
import { PriorityBadge } from './PriorityBadge'
import { SourceBadge } from './SourceBadge'

/**
 * @param {{
 *   selected: import('../types/review.js').ReviewItemState,
 *   onClose: () => void,
 *   isDesktop: boolean,
 *   onEdit: (item) => void,
 * }} props
 */
function DetailPanelContent({ selected, onClose, isDesktop, onEdit }) {
  const { markReviewed, snoozeItem, escalateItem, setNote, deleteItem, setOwnerFilter, setSourceFilter, setTagsFilter } = useReviewQueue()
  const noteId = useId()
  const [noteDraft, setNoteDraft] = useState(() => selected.note || '')
  const [aiSummary, setAiSummary] = useState(null)
  const [aiLoading, setAiLoading] = useState(false)

  const handleGenerateSummary = async () => {
    setAiLoading(true)
    try {
      const text = await fetchMockAiSummary(selected.description)
      setAiSummary(text)
    } finally {
      setAiLoading(false)
    }
  }

  const suggestedPriority = suggestPriorityFromText(selected.description)
  const ownerLabel = selected.owner ?? 'Unassigned'

  return (
    <>
      <div
        className={`flex shrink-0 items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800 ${
          !isDesktop ? 'pt-4' : ''
        }`}
      >
        <h2
          id="detail-title"
          className="min-w-0 flex-1 pr-2 text-lg font-semibold leading-tight text-slate-900 dark:text-white"
        >
          {selected.title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
          aria-label="Close detail panel"
        >
          <span className="text-xl leading-none" aria-hidden>
            ×
          </span>
        </button>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 py-4">
        {(selected.snoozed || selected.escalated) && (
          <div className="flex flex-wrap gap-2">
            {selected.snoozed && (
              <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200">
                Snoozed
              </span>
            )}
            {selected.escalated && (
              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-900 dark:bg-amber-950 dark:text-amber-100">
                Escalated
              </span>
            )}
          </div>
        )}

        <section aria-label="Signal metadata">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Metadata
          </h3>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900/80">
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Status</dt>
              <dd className="mt-0.5 capitalize text-slate-900 dark:text-slate-100">
                {selected.status}
              </dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900/80">
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Priority</dt>
              <dd className="mt-0.5">
                <PriorityBadge priority={selected.priority} />
              </dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900/80">
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Source</dt>
              <dd className="mt-0.5">
                {selected.source === 'Email' ? (
                  <a
                    href="mailto:support@company.com"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    <SourceBadge source={selected.source} />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSourceFilter(selected.source)}
                    className="hover:underline"
                  >
                    <SourceBadge source={selected.source} />
                  </button>
                )}
              </dd>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 dark:bg-slate-900/80">
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Owner</dt>
              <dd className="mt-0.5 text-slate-900 dark:text-slate-100">
                {selected.owner ? (
                  <button
                    type="button"
                    onClick={() => setOwnerFilter(selected.owner)}
                    className="text-left hover:underline"
                  >
                    {ownerLabel}
                  </button>
                ) : (
                  ownerLabel
                )}
              </dd>
            </div>
            <div className="col-span-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-900/80">
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Created date
              </dt>
              <dd className="mt-0.5 text-slate-900 dark:text-slate-100">
                <time dateTime={selected.createdAt}>
                  {new Date(selected.createdAt).toLocaleString()}
                </time>
              </dd>
            </div>
            <div className="col-span-2 rounded-xl bg-slate-50 p-3 dark:bg-slate-900/80">
              <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">Score</dt>
              <dd className="mt-0.5 text-lg font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                {Math.round(selected.score)} / 100
              </dd>
            </div>
          </dl>
        </section>

        <div>
          <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Summary
          </h3>
          <p className="text-sm text-slate-700 dark:text-slate-300">{selected.summary}</p>
        </div>

        <div>
          <h3 className="mb-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Description
          </h3>
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {selected.description}
          </p>
        </div>

        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Tags
          </h3>
          <div className="flex flex-wrap gap-2">
            {selected.tags.map((tag, idx) => (
              <button
                key={`${tag}-${idx}`}
                type="button"
                onClick={() => setTagsFilter([tag])}
                className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <section
          className="rounded-2xl border border-violet-200/80 bg-violet-50/60 p-4 dark:border-violet-900/50 dark:bg-violet-950/40"
          aria-label="AI-assisted insights"
        >
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-violet-700 dark:text-violet-300">
            AI-generated features
          </p>
          <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                AI-suggested priority
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-500">
                Heuristic keyword scan of the description (demo — not a real model).
              </p>
            </div>
            <PriorityBadge priority={suggestedPriority} className="shrink-0" />
          </div>
          <button
            type="button"
            onClick={handleGenerateSummary}
            disabled={aiLoading}
            className="mb-3 w-full rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-violet-500 dark:hover:bg-violet-400"
          >
            {aiLoading ? 'Generating…' : 'Generate AI summary'}
          </button>
          {aiSummary && (
            <div className="rounded-xl border border-violet-200 bg-white/90 p-3 text-sm text-slate-800 dark:border-violet-900 dark:bg-slate-900/90 dark:text-slate-100">
              <p className="mb-1 text-[10px] font-semibold uppercase text-violet-600 dark:text-violet-400">
                AI-generated summary
              </p>
              <p>{aiSummary}</p>
            </div>
          )}
        </section>

        <div className="flex flex-col gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
          <label htmlFor={noteId} className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Add note
          </label>
          <textarea
            id={noteId}
            value={noteDraft}
            onChange={(e) => setNoteDraft(e.target.value)}
            rows={3}
            placeholder="Internal note (saved to this item in session)…"
            className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          />
          <button
            type="button"
            onClick={() => setNote(selected.id, noteDraft)}
            className="self-start rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Save note
          </button>
        </div>

        <div className="mt-auto flex flex-col gap-2 border-t border-slate-200 pb-6 pt-4 dark:border-slate-800">
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => onEdit(selected)}
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => {
                if (confirm('Are you sure you want to delete this review?')) {
                  deleteItem(selected.id)
                  onClose()
                }
              }}
              className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-red-700 dark:bg-red-500 dark:hover:bg-red-600"
            >
              Delete
            </button>
            <button
              type="button"
              onClick={() => markReviewed(selected.id)}
              className="rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600"
            >
              Mark as reviewed
            </button>
            <button
              type="button"
              onClick={() => snoozeItem(selected.id)}
              className="rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-sm font-semibold text-indigo-900 hover:bg-indigo-100 dark:border-indigo-900 dark:bg-indigo-950 dark:text-indigo-100 dark:hover:bg-indigo-900"
            >
              Snooze
            </button>
            <button
              type="button"
              onClick={() => escalateItem(selected.id)}
              className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-950 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-100 dark:hover:bg-amber-900 sm:col-span-2"
            >
              Escalate
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export function DetailPanel({ onEdit }) {
  const { selected, selectedId, setSelectedId, lastSelectedCardRef } =
    useReviewQueue()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const panelRef = useRef(null)
  const reducedMotion = useReducedMotion()

  const close = useCallback(() => setSelectedId(null), [setSelectedId])

  useFocusTrap(panelRef, Boolean(selectedId))

  useEffect(() => {
    if (!selectedId) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [selectedId, close])

  useEffect(() => {
    if (selectedId) return
    const el = lastSelectedCardRef?.current
    if (el && typeof el.focus === 'function') el.focus()
  }, [selectedId, lastSelectedCardRef])

  const panelVariants = isDesktop
    ? {
        initial: { x: '100%' },
        animate: { x: 0 },
        exit: { x: '100%' },
      }
    : {
        initial: { y: '100%' },
        animate: { y: 0 },
        exit: { y: '100%' },
      }

  const panelClassName = isDesktop
    ? 'bottom-0 right-0 top-0 w-full max-w-md rounded-none border-l border-slate-200 dark:border-slate-800'
    : 'inset-0 left-0 right-0 top-0 max-h-[100dvh] rounded-none border-0 border-slate-200 dark:border-slate-800'

  return (
    <AnimatePresence>
      {selected && (
        <>
          <Motion.button
            type="button"
            aria-label="Close panel"
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px]"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={reducedMotion ? undefined : { opacity: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0 }}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
            }
            onClick={close}
          />
          <Motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-title"
            tabIndex={-1}
            className={`fixed z-50 flex max-h-[100dvh] flex-col overflow-hidden bg-white shadow-2xl dark:bg-slate-950 ${panelClassName}`}
            initial={reducedMotion ? false : panelVariants.initial}
            animate={reducedMotion ? undefined : panelVariants.animate}
            exit={reducedMotion ? undefined : panelVariants.exit}
            transition={
              reducedMotion
                ? { duration: 0 }
                : { type: 'spring', damping: 32, stiffness: 400, mass: 0.85 }
            }
          >
            <DetailPanelContent
              key={selected.id}
              selected={selected}
              onClose={close}
              isDesktop={isDesktop}
              onEdit={onEdit}
            />
          </Motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
