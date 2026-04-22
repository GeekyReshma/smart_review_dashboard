import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { getItems, createItem as createItemService, updateItem as updateItemService, deleteItem as deleteItemService } from '../services/reviewService'
import { filterReviews, sortReviews } from '../utils/filters'
import {
  applyThemeClass,
  loadPreferences,
  loadTheme,
  savePreferences,
  saveTheme,
  loadDensity,
  saveDensity,
} from '../utils/storage'
import { ReviewQueueContext } from './queueContext'

function getInitialPreferences() {
  const prefs = loadPreferences()
  return {
    search: prefs.search,
    status: prefs.status,
    priority: prefs.priority,
    source: prefs.source,
    sort: prefs.sort,
    owner: prefs.owner,
    tags: prefs.tags,
  }
}

export function ReviewQueueProvider({ children }) {
  const initialPrefs = getInitialPreferences()
  const [theme, setThemeState] = useState(() => loadTheme())
  const [density, setDensityState] = useState(() => loadDensity())
  const [search, setSearch] = useState(initialPrefs.search)
  const [statusFilter, setStatusFilter] = useState(initialPrefs.status)
  const [priorityFilter, setPriorityFilter] = useState(initialPrefs.priority)
  const [sourceFilter, setSourceFilter] = useState(initialPrefs.source)
  const [ownerFilter, setOwnerFilter] = useState(initialPrefs.owner)
  const [tagsFilter, setTagsFilter] = useState(initialPrefs.tags)
  const [sortBy, setSortBy] = useState(initialPrefs.sort)

  const searchInputRef = useRef(null)
  const lastSelectedCardRef = useRef(null)

  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(null)
  const [selectedId, setSelectedId] = useState(null)

  useEffect(() => {
    applyThemeClass(theme)
    saveTheme(theme)
  }, [theme])

  useEffect(() => {
    saveDensity(density)
  }, [density])

  useEffect(() => {
    savePreferences({
      search,
      status: statusFilter,
      priority: priorityFilter,
      source: sourceFilter,
      sort: sortBy,
      owner: ownerFilter,
      tags: tagsFilter,
    })
  }, [search, statusFilter, priorityFilter, sourceFilter, sortBy, ownerFilter, tagsFilter])

  const loadData = useCallback(async () => {
    setLoading(true)
    setLoadError(null)
    try {
      const raw = await getItems()
      const enriched = raw.map((r) => ({
        ...r,
        snoozed: false,
        escalated: false,
        note: '',
      }))
      setItems(enriched)
    } catch {
      setLoadError('Failed to load review queue')
      setItems([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- async initial fetch
    void loadData()
  }, [loadData])

  const setTheme = useCallback((next) => {
    setThemeState(next)
  }, [])

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [])

  const setDensity = useCallback((next) => {
    setDensityState(next)
  }, [])

  const toggleDensity = useCallback(() => {
    setDensityState((prev) => (prev === 'comfortable' ? 'compact' : 'comfortable'))
  }, [])

  const clearFilters = useCallback(() => {
    setSearch('')
    setStatusFilter('all')
    setPriorityFilter('all')
    setSourceFilter('all')
    setOwnerFilter('')
    setTagsFilter([])
    setSortBy('date')
  }, [])

  const filteredSorted = useMemo(() => {
    const f = filterReviews(
      items,
      search,
      statusFilter,
      priorityFilter,
      sourceFilter,
      ownerFilter,
      tagsFilter,
    )
    return sortReviews(f, sortBy)
  }, [items, search, statusFilter, priorityFilter, sourceFilter, sortBy, ownerFilter, tagsFilter])

  const selected = useMemo(
    () => items.find((i) => i.id === selectedId) ?? null,
    [items, selectedId],
  )

  const updateItemLocal = useCallback((id, patch) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    )
  }, [])

  const updateItem = useCallback(async (id, patch) => {
    try {
      await updateItemService(id, patch)
      updateItemLocal(id, patch)
    } catch (error) {
      setLoadError('Failed to update item')
    }
  }, [updateItemLocal])

  const createItemLocal = useCallback((item) => {
    setItems((prev) => [...prev, item])
  }, [])

  const createItemContext = useCallback(async (item) => {
    try {
      const newItem = await createItemService(item)
      createItemLocal(newItem)
    } catch (error) {
      setLoadError('Failed to create item')
    }
  }, [createItemLocal])

  const deleteItemLocal = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const deleteItemContext = useCallback(async (id) => {
    try {
      await deleteItemService(id)
      deleteItemLocal(id)
    } catch (error) {
      setLoadError('Failed to delete item')
    }
  }, [deleteItemLocal])

  const markReviewed = useCallback(
    (id) => updateItem(id, { status: 'reviewed' }),
    [updateItem],
  )

  const snoozeItem = useCallback(
    (id) => updateItem(id, { snoozed: true }),
    [updateItem],
  )

  const escalateItem = useCallback(
    (id) => updateItem(id, { escalated: true }),
    [updateItem],
  )

  const setNote = useCallback(
    (id, note) => updateItem(id, { note }),
    [updateItem],
  )

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      density,
      setDensity,
      toggleDensity,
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
      lastSelectedCardRef,
      items,
      loading,
      loadError,
      refetch: loadData,
      clearFilters,
      filteredSorted,
      selectedId,
      setSelectedId,
      selected,
      markReviewed,
      snoozeItem,
      escalateItem,
      setNote,
      createItem: createItemContext,
      deleteItem: deleteItemContext,
    }),
    [
      theme,
      setTheme,
      toggleTheme,
      search,
      statusFilter,
      priorityFilter,
      sourceFilter,
      sortBy,
      items,
      loading,
      loadError,
      loadData,
      clearFilters,
      filteredSorted,
      selectedId,
      selected,
      markReviewed,
      snoozeItem,
      escalateItem,
      setNote,
    ],
  )

  return (
    <ReviewQueueContext.Provider value={value}>
      {children}
    </ReviewQueueContext.Provider>
  )
}
