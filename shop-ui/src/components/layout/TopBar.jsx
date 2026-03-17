// src/components/layout/TopBar.jsx
import { useState } from 'react'
import { Menu, Bell, Search, AlertCircle } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'

export default function TopBar({ onMenuClick, title, subtitle }) {
  const { tenant } = useAuthStore()
  const [searchOpen, setSearchOpen] = useState(false)

  // Subscription warning
  const daysLeft = tenant?.days_remaining
  const showWarning = daysLeft !== undefined && daysLeft <= 5

  return (
    <header className="fixed top-0 right-0 left-60 z-30 h-[60px] flex items-center gap-4 px-5 bg-bg-surface/90 backdrop-blur-xs border-b border-bg-border">
      {/* Mobile menu */}
      <button
        onClick={onMenuClick}
        className="lg:hidden w-8 h-8 flex items-center justify-center rounded text-text-muted hover:text-text-primary hover:bg-bg-hover"
      >
        <Menu size={18} />
      </button>

      {/* Page title */}
      <div className="flex-1 min-w-0">
        {title && (
          <h1 className="font-display font-semibold text-base text-text-primary truncate">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="text-2xs text-text-muted truncate">{subtitle}</p>
        )}
      </div>

      {/* Subscription warning */}
      {showWarning && (
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-warning-bg border border-warning text-warning-text text-xs">
          <AlertCircle size={12} />
          <span>{daysLeft <= 0 ? 'Trial expired' : `${daysLeft}d trial left`}</span>
        </div>
      )}

      {/* Right actions */}
      <div className="flex items-center gap-1">
        <button className="w-8 h-8 flex items-center justify-center rounded text-text-muted hover:text-text-primary hover:bg-bg-hover">
          <Search size={16} />
        </button>
        <button className="relative w-8 h-8 flex items-center justify-center rounded text-text-muted hover:text-text-primary hover:bg-bg-hover">
          <Bell size={16} />
        </button>
      </div>
    </header>
  )
}
