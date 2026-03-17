// src/utils/formatters.js

// ── Currency ──────────────────────────────────────────────────────
export function formatCurrency(amount, compact = false) {
  const num = parseFloat(amount) || 0
  if (compact && num >= 100000) {
    return `₹${(num / 100000).toFixed(2)}L`
  }
  if (compact && num >= 1000) {
    return `₹${(num / 1000).toFixed(1)}K`
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num)
}

// ── Date ──────────────────────────────────────────────────────────
export function formatDate(date, options = {}) {
  if (!date) return '—'
  const d = new Date(date)
  if (isNaN(d)) return '—'
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    ...options,
  }).format(d)
}

export function formatDateShort(date) {
  return formatDate(date, { year: undefined })
}

export function formatDateTime(date) {
  if (!date) return '—'
  const d = new Date(date)
  if (isNaN(d)) return '—'
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(d)
}

export function today() {
  return new Date().toISOString().split('T')[0]
}

export function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().split('T')[0]
}

// ── Number ────────────────────────────────────────────────────────
export function formatNumber(num, decimals = 2) {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0,
  }).format(parseFloat(num) || 0)
}

export function formatPercent(num, decimals = 1) {
  return `${(parseFloat(num) || 0).toFixed(decimals)}%`
}

// ── Text ──────────────────────────────────────────────────────────
export function capitalize(str) {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
}

export function truncate(str, max = 30) {
  if (!str) return ''
  return str.length > max ? str.slice(0, max) + '…' : str
}

export function initials(name) {
  if (!name) return '?'
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
}

// ── Profit ────────────────────────────────────────────────────────
export function profitMargin(revenue, profit) {
  const r = parseFloat(revenue)
  const p = parseFloat(profit)
  if (!r) return 0
  return ((p / r) * 100).toFixed(1)
}
