// src/components/ui/Skeleton.jsx

export function Skeleton({ className = '', width, height }) {
  return (
    <div
      className={`skeleton rounded ${className}`}
      style={{ width, height: height || '1rem' }}
    />
  )
}

export function SkeletonText({ lines = 3, className = '' }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton key={i} className={i === lines - 1 ? 'w-3/4' : 'w-full'} />
      ))}
    </div>
  )
}

export function SkeletonCard({ className = '' }) {
  return (
    <div className={`ss-card ${className}`}>
      <div className="flex flex-col gap-3">
        <Skeleton className="w-1/3 h-3" />
        <Skeleton className="w-1/2 h-7" />
        <Skeleton className="w-1/4 h-3" />
      </div>
    </div>
  )
}

export function SkeletonTable({ rows = 5, cols = 4 }) {
  return (
    <div className="ss-card p-0 overflow-hidden">
      {/* Header */}
      <div className="flex gap-4 px-4 py-3 border-b border-bg-border">
        {Array.from({ length: cols }).map((_, i) => (
          <Skeleton key={i} className="h-3 flex-1" />
        ))}
      </div>
      {/* Rows */}
      {Array.from({ length: rows }).map((_, r) => (
        <div key={r} className="flex gap-4 px-4 py-3 border-b border-bg-border last:border-0">
          {Array.from({ length: cols }).map((_, c) => (
            <Skeleton key={c} className="h-4 flex-1" style={{ width: `${60 + Math.random() * 30}%` }} />
          ))}
        </div>
      ))}
    </div>
  )
}

export default Skeleton
