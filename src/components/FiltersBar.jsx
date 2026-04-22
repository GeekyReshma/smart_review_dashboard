import { useReviewQueue } from '../context/useReviewQueue'

const SOURCES = ['Slack', 'Email', 'Support', 'Monitoring', 'User Report']
const inputClass = 'border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200'

export function FiltersBar() {
  const {
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    sourceFilter,
    setSourceFilter,
    ownerFilter,
    setOwnerFilter,
    tagsFilter,
    setTagsFilter,
    sortBy,
    setSortBy,
    searchInputRef,
    items,
  } = useReviewQueue()

  const owners = [...new Set(items.map(item => item.owner).filter(Boolean))].sort()
  const allTags = [...new Set(items.flatMap(item => item.tags))].sort()

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:flex-wrap">
        <label className="flex min-w-[200px] flex-1 flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400">
          <span className="flex items-center justify-between gap-2">
            Search
            <span className="hidden font-normal text-slate-400 sm:inline dark:text-slate-500">
              ?K / Ctrl+K
            </span>
          </span>
          <input
            ref={searchInputRef}
            id="queue-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search signals… (Press /)"
            className={inputClass}
            autoComplete="off"
            aria-label="Search reviews by title or summary"
          />
        </label>
        <label className="flex w-full min-w-[140px] flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 sm:w-auto">
          Status
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={inputClass}
            aria-label="Filter by status"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="reviewed">Reviewed</option>
          </select>
        </label>
        <label className="flex w-full min-w-[140px] flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 sm:w-auto">
          Priority
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className={inputClass}
            aria-label="Filter by priority"
          >
            <option value="all">All</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </label>
        <label className="flex w-full min-w-[160px] flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 sm:w-auto">
          Source
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className={inputClass}
            aria-label="Filter by source"
          >
            <option value="all">All sources</option>
            {SOURCES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="flex w-full min-w-[140px] flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 sm:w-auto">
          Owner
          <select
            value={ownerFilter}
            onChange={(e) => setOwnerFilter(e.target.value)}
            className={inputClass}
            aria-label="Filter by owner"
          >
            <option value="">All owners</option>
            {owners.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </label>
        <label className="flex w-full min-w-[160px] flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 sm:w-auto">
          Tags
          <select
            multiple
            value={tagsFilter}
            onChange={(e) => {
              const selected = Array.from(e.target.selectedOptions, (option) => option.value)
              setTagsFilter(selected)
            }}
            className={inputClass}
            aria-label="Filter by tags"
          >
            {allTags.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="flex w-full min-w-[140px] flex-col gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 sm:w-auto">
          Sort by
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={inputClass}
            aria-label="Sort reviews"
          >
            <option value="date">Date</option>
            <option value="priority">Priority</option>
            <option value="score">Score</option>
          </select>
        </label>
      </div>
    </div>
  )
}
