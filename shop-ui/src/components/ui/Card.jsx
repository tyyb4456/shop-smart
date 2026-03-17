// src/components/ui/Card.jsx
export function Card({ children, className = '', elevated = false, onClick, ...props }) {
  return (
    <div
      className={[elevated ? 'ss-card-elevated' : 'ss-card', onClick ? 'cursor-pointer' : '', className].filter(Boolean).join(' ')}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardHeader({ children, className = '', action }) {
  return (
    <div className={`flex items-start justify-between gap-3 mb-4 ${className}`}>
      <div>{children}</div>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  )
}

export function CardTitle({ children, className = '' }) {
  return (
    <h3 className={`font-display font-semibold text-base text-text-primary ${className}`}>
      {children}
    </h3>
  )
}

export function CardSubtitle({ children, className = '' }) {
  return (
    <p className={`text-xs text-text-muted mt-0.5 ${className}`}>{children}</p>
  )
}

export function StatCard({ label, value, change, changeType = 'up', icon, accent, className = '' }) {
  return (
    <div className={`stat-card ${accent ? 'border-l-2 border-l-plum' : ''} ${className}`}>
      <div className="flex items-start justify-between">
        <span className="stat-label">{label}</span>
        {icon && (
          <span className="w-8 h-8 rounded bg-accent-subtle flex items-center justify-center text-beige opacity-80 text-sm flex-shrink-0">
            {icon}
          </span>
        )}
      </div>
      <div className="stat-value">{value}</div>
      {change !== undefined && (
        <div className={changeType === 'up' ? 'stat-change-up' : 'stat-change-down'}>
          <span>{changeType === 'up' ? '↑' : '↓'}</span>
          <span>{change}</span>
        </div>
      )}
    </div>
  )
}

export default Card
