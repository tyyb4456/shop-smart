// src/hooks/useTable.js
import { useState, useMemo } from 'react'

// ── useSearch ─────────────────────────────────────────────────
export function useSearch(data, keys) {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    if (!query.trim()) return data
    const q = query.toLowerCase()
    return data.filter((item) =>
      keys.some((key) => {
        const val = key.split('.').reduce((obj, k) => obj?.[k], item)
        return String(val ?? '').toLowerCase().includes(q)
      })
    )
  }, [data, query, keys])

  return { query, setQuery, filtered }
}

// ── usePagination ─────────────────────────────────────────────
export function usePagination(data, pageSize = 20) {
  const [page, setPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(data.length / pageSize))
  const safePage   = Math.min(page, totalPages)

  const paginated = useMemo(
    () => data.slice((safePage - 1) * pageSize, safePage * pageSize),
    [data, safePage, pageSize]
  )

  // Reset to page 1 when data changes
  const reset = () => setPage(1)

  return {
    page: safePage,
    totalPages,
    paginated,
    setPage,
    reset,
    from: (safePage - 1) * pageSize + 1,
    to:   Math.min(safePage * pageSize, data.length),
    total: data.length,
  }
}

// ── useSort ───────────────────────────────────────────────────
export function useSort(data, defaultKey = null, defaultDir = 'desc') {
  const [sortKey, setSortKey] = useState(defaultKey)
  const [sortDir, setSortDir] = useState(defaultDir)

  const toggle = (key) => {
    if (key === sortKey) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('desc')
    }
  }

  const sorted = useMemo(() => {
    if (!sortKey) return data
    return [...data].sort((a, b) => {
      const va = a[sortKey]
      const vb = b[sortKey]
      const diff = typeof va === 'number' ? va - vb : String(va).localeCompare(String(vb))
      return sortDir === 'asc' ? diff : -diff
    })
  }, [data, sortKey, sortDir])

  return { sorted, sortKey, sortDir, toggle }
}
