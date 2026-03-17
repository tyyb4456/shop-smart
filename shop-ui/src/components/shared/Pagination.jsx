// src/components/shared/Pagination.jsx
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function Pagination({ page, totalPages, onPageChange, className = '' }) {
  if (totalPages <= 1) return null

  const pages = []
  const delta = 2
  const left  = Math.max(1, page - delta)
  const right = Math.min(totalPages, page + delta)

  if (left > 1)          pages.push(1, left > 2 ? '…' : null)
  for (let i = left; i <= right; i++) pages.push(i)
  if (right < totalPages) pages.push(right < totalPages - 1 ? '…' : null, totalPages)

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="btn btn-sm btn-secondary w-7 h-7 p-0 disabled:opacity-30"
      >
        <ChevronLeft size={14} />
      </button>

      {pages.filter(Boolean).map((p, i) =>
        p === '…' ? (
          <span key={`ellipsis-${i}`} className="text-text-muted text-xs px-1">…</span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={[
              'btn btn-sm w-7 h-7 p-0 text-xs',
              p === page ? 'btn-primary' : 'btn-secondary',
            ].join(' ')}
          >
            {p}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="btn btn-sm btn-secondary w-7 h-7 p-0 disabled:opacity-30"
      >
        <ChevronRight size={14} />
      </button>
    </div>
  )
}
