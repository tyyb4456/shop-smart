// src/components/ui/Badge.jsx
const variantMap = {
  default: 'badge-muted',
  plum:    'badge-plum',
  success: 'badge-success',
  warning: 'badge-warning',
  danger:  'badge-danger',
  info:    'badge-info',
}

// Payment status → badge variant
export const paymentBadge = (status) => {
  const map = {
    paid:    'success',
    loan:    'warning',
    partial: 'info',
  }
  return map[status?.toLowerCase()] || 'default'
}

// Loan status → badge variant
export const loanBadge = (status) => {
  const map = {
    pending:  'warning',
    partial:  'info',
    paid:     'success',
    overdue:  'danger',
  }
  return map[status?.toLowerCase()] || 'default'
}

export function Badge({ children, variant = 'default', dot, className = '' }) {
  return (
    <span className={`${variantMap[variant]} ${className}`}>
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      )}
      {children}
    </span>
  )
}

export default Badge
