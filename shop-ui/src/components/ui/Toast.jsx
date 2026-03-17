// src/components/ui/Toast.jsx
import { createContext, useContext, useState, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

const icons = {
  success: <CheckCircle size={16} />,
  danger:  <XCircle size={16} />,
  warning: <AlertTriangle size={16} />,
  info:    <Info size={16} />,
}

const variantStyles = {
  success: 'border-success text-success-text',
  danger:  'border-danger-DEFAULT text-danger-text',
  warning: 'border-warning text-warning-text',
  info:    'border-info text-info-text',
}

function ToastItem({ id, message, type = 'info', onRemove }) {
  return (
    <div
      className={[
        'flex items-start gap-3 px-4 py-3 rounded-lg border bg-bg-card shadow-card-lg',
        'animate-slide-in-right min-w-[280px] max-w-sm',
        variantStyles[type],
      ].join(' ')}
    >
      <span className="flex-shrink-0 mt-0.5">{icons[type]}</span>
      <p className="text-sm text-text-primary flex-1">{message}</p>
      <button
        onClick={() => onRemove(id)}
        className="flex-shrink-0 text-text-muted hover:text-text-primary transition-colors"
      >
        <X size={14} />
      </button>
    </div>
  )
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const add = useCallback((message, type = 'info', duration = 4000) => {
    const id = Date.now() + Math.random()
    setToasts(prev => [...prev, { id, message, type }])
    if (duration > 0) {
      setTimeout(() => remove(id), duration)
    }
    return id
  }, [])

  const remove = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const toast = {
    success: (msg, dur) => add(msg, 'success', dur),
    error:   (msg, dur) => add(msg, 'danger', dur),
    warning: (msg, dur) => add(msg, 'warning', dur),
    info:    (msg, dur) => add(msg, 'info', dur),
  }

  return (
    <ToastContext.Provider value={toast}>
      {children}
      {createPortal(
        <div className="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 items-end">
          {toasts.map(t => (
            <ToastItem key={t.id} {...t} onRemove={remove} />
          ))}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be inside ToastProvider')
  return ctx
}

export default ToastProvider
