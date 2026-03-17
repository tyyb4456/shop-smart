// src/components/ui/Table.jsx
import { ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react'

export function Table({ children, className = '' }) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="ss-table">{children}</table>
    </div>
  )
}

export function Thead({ children }) {
  return <thead>{children}</thead>
}

export function Tbody({ children }) {
  return <tbody>{children}</tbody>
}

export function Tr({ children, className = '', onClick }) {
  return (
    <tr className={`${onClick ? 'cursor-pointer' : ''} ${className}`} onClick={onClick}>
      {children}
    </tr>
  )
}

export function Th({ children, className = '', sortable, sortDir, onSort }) {
  return (
    <th
      className={`${className} ${sortable ? 'cursor-pointer select-none' : ''}`}
      onClick={sortable ? onSort : undefined}
    >
      <div className="flex items-center gap-1">
        {children}
        {sortable && (
          <span className="text-text-muted opacity-60">
            {sortDir === 'asc' ? (
              <ChevronUp size={12} />
            ) : sortDir === 'desc' ? (
              <ChevronDown size={12} />
            ) : (
              <ChevronsUpDown size={12} />
            )}
          </span>
        )}
      </div>
    </th>
  )
}

export function Td({ children, className = '', mono, currency }) {
  return (
    <td
      className={[
        className,
        mono || currency ? 'font-mono text-currency' : '',
        currency ? 'text-right' : '',
      ].filter(Boolean).join(' ')}
    >
      {children}
    </td>
  )
}

export function EmptyRow({ cols, message = 'No data found' }) {
  return (
    <tr>
      <td colSpan={cols} className="px-4 py-12 text-center text-text-muted text-sm">
        {message}
      </td>
    </tr>
  )
}

export default Table
