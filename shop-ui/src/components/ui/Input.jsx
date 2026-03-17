// src/components/ui/Input.jsx
import { forwardRef } from 'react'

export const Input = forwardRef(function Input(
  { label, error, hint, className = '', size = 'md', icon, ...props },
  ref
) {
  const baseClass = size === 'lg' ? 'input-lg' : 'input'
  const cls = [baseClass, error ? 'border-danger-DEFAULT' : '', className].filter(Boolean).join(' ')

  return (
    <div className="flex flex-col gap-1">
      {label && <label className="label">{label}</label>}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-4 h-4 flex items-center">
            {icon}
          </span>
        )}
        <input
          ref={ref}
          className={icon ? `${cls} pl-9` : cls}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-danger-text">{error}</p>}
      {hint && !error && <p className="text-xs text-text-muted">{hint}</p>}
    </div>
  )
})

export const Textarea = forwardRef(function Textarea(
  { label, error, hint, className = '', rows = 4, ...props },
  ref
) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="label">{label}</label>}
      <textarea
        ref={ref}
        rows={rows}
        className={[
          'input h-auto py-2 resize-none',
          error ? 'border-danger-DEFAULT' : '',
          className,
        ].filter(Boolean).join(' ')}
        {...props}
      />
      {error && <p className="text-xs text-danger-text">{error}</p>}
      {hint && !error && <p className="text-xs text-text-muted">{hint}</p>}
    </div>
  )
})

export const Select = forwardRef(function Select(
  { label, error, hint, className = '', children, placeholder, ...props },
  ref
) {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="label">{label}</label>}
      <select
        ref={ref}
        className={[
          'input cursor-pointer',
          error ? 'border-danger-DEFAULT' : '',
          className,
        ].filter(Boolean).join(' ')}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {children}
      </select>
      {error && <p className="text-xs text-danger-text">{error}</p>}
      {hint && !error && <p className="text-xs text-text-muted">{hint}</p>}
    </div>
  )
})

export default Input
